#!/bin/sh
# compila a engine para o navegador (precisa de: rustup target add wasm32-unknown-unknown)
set -e
cd "$(dirname "$0")/../engine"
cargo build --release --lib --target wasm32-unknown-unknown
cp target/wasm32-unknown-unknown/release/engine.wasm ../src/engine/engine.wasm
