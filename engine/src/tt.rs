//! Tabela de transposição: sobrevive entre buscas, então um ramo já calculado não é refeito.
use crate::position::Move;

pub const EXACT: u8 = 0;
pub const LOWER: u8 = 1;
pub const UPPER: u8 = 2;

#[derive(Clone, Copy, Default)]
pub struct Entry {
    pub key: u64,
    pub mv: Move,
    pub score: i16,
    pub depth: i8,
    pub bound: u8,
}

pub struct Table {
    entries: Vec<Entry>,
    mask: usize,
}

impl Table {
    pub fn new(megabytes: usize) -> Table {
        let n = (megabytes * 1024 * 1024 / std::mem::size_of::<Entry>()).next_power_of_two() / 2;
        Table { entries: vec![Entry::default(); n.max(1024)], mask: n.max(1024) - 1 }
    }
    pub fn clear(&mut self) { self.entries.fill(Entry::default()); }
    pub fn get(&self, key: u64) -> Option<Entry> {
        let e = self.entries[key as usize & self.mask];
        (e.key == key).then_some(e)
    }
    pub fn put(&mut self, key: u64, mv: Move, score: i32, depth: i32, bound: u8) {
        let e = &mut self.entries[key as usize & self.mask];
        if e.key != key || depth >= e.depth as i32 || bound == EXACT {
            let mv = if mv == Move::NONE && e.key == key { e.mv } else { mv };
            *e = Entry { key, mv, score: score as i16, depth: depth.clamp(0, 127) as i8, bound };
        }
    }
}
