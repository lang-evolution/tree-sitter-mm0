extern fn tree_sitter_mm0() callconv(.c) *const anyopaque;

pub fn language() *const anyopaque {
    return tree_sitter_mm0();
}
