//! Ponte com o JavaScript: texto entra, texto sai; pesos entram como bytes.
use crate::nnue::{Network, Output};
use crate::protocol::Engine;
use std::cell::RefCell;

thread_local! {
    static ENGINE: RefCell<Option<Engine>> = const { RefCell::new(None) };
}

fn with<T>(f: impl FnOnce(&mut Engine) -> T) -> T {
    ENGINE.with(|e| f(e.borrow_mut().get_or_insert_with(|| Engine::new(32))))
}

#[no_mangle]
pub extern "C" fn alloc(len: usize) -> *mut u8 {
    let mut v = std::mem::ManuallyDrop::new(vec![0u8; len].into_boxed_slice());
    v.as_mut_ptr()
}

/// devolve a memória obtida de `alloc` ou de `command`
///
/// # Safety
/// `ptr` e `len` têm de vir de uma dessas funções, e só uma vez.
#[no_mangle]
pub unsafe extern "C" fn dealloc(ptr: *mut u8, len: usize) {
    drop(Box::from_raw(std::ptr::slice_from_raw_parts_mut(ptr, len)));
}

unsafe fn bytes<'a>(ptr: *const u8, len: usize) -> &'a [u8] { std::slice::from_raw_parts(ptr, len) }

/// resposta = (ponteiro << 32) | tamanho
///
/// # Safety
/// `ptr`/`len` têm de apontar para memória válida desta instância.
#[no_mangle]
pub unsafe extern "C" fn command(ptr: *const u8, len: usize) -> u64 {
    let text = std::str::from_utf8(bytes(ptr, len)).unwrap_or("");
    let reply = with(|e| e.command(text)).into_bytes().into_boxed_slice();
    let n = reply.len();
    let p = Box::into_raw(reply) as *mut u8;
    (p as u64) << 32 | n as u64
}

/// # Safety
/// como em `command`
#[no_mangle]
pub unsafe extern "C" fn load_net(ptr: *const u8, len: usize) -> u32 {
    let net = Network::load(bytes(ptr, len));
    with(|e| {
        let ok = net.is_some();
        if ok { e.search.net = net; e.search.clear(); }
        ok as u32
    })
}

/// len = 0 volta à camada da rede base. A tabela é limpa: as notas mudam de um bot para outro.
///
/// # Safety
/// como em `command`
#[no_mangle]
pub unsafe extern "C" fn load_bot(ptr: *const u8, len: usize) -> u32 {
    let bot = if len == 0 { None } else { match Output::load_bot(bytes(ptr, len)) { Some(b) => Some(b), None => return 0 } };
    with(|e| { e.search.bot = bot; e.search.clear(); });
    1
}
