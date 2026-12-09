/**
 * @file Mm0 grammar for tree-sitter
 * @author Andreas
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: "mm0",

  rules: {
    // TODO: add the actual grammar rules
    source_file: $ => "hello"
  }
});
