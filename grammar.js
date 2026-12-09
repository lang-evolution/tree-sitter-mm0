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
    source_file: $ => "import",
    token: $ => ch

    // TODO convert
    // 
    // mm0-file ::= (statement)*
    // statement ::= sort-stmt
    //            |  term-stmt
    //            |  assert-stmt
    //            |  def-stmt
    //            |  notation-stmt
    //            |  inout-stmt
    // 
    //
    // 
    // sort-stmt ::= ('pure')? ('strict')? ('provable')? ('free')? 'sort' identifier ';'
    // 
    //
    // 
    // term-stmt ::= 'term' identifier (type-binder)* ':' arrow-type ';'
    // identifier_ ::= identifier | '_'
    // type ::= identifier (identifier)*
    // type-binder ::= '{' (identifier)* ':' type '}'
    //              |  '(' (identifier_)* ':' type ')'
    // arrow-type ::= type | type '>' arrow-type
    //
    //
    // assert-stmt ::= ('axiom' | 'theorem') identifier
    //    (formula-type-binder)* ':' formula-arrow-type ';'
    // formula-type-binder ::= '{' (identifier)* ':' type '}'
    //                      |  '(' (identifier_)* ':' (type | formula) ')'
    // formula-arrow-type ::= formula | (type | formula) '>' formula-arrow-type
    // formula ::= math-string
    // 
    //
    //
    // 
    // def-stmt ::= 'def' identifier (dummy-binder)* ':'
    //   type ('=' formula)? ';'
    // dummy-binder ::= '{' (dummy-identifier)* ':' type '}'
    //               |  '(' (dummy-identifier)* ':' type ')'
    // dummy-identifier ::= '.' identifier | identifier_
    //
    //
    // notation-stmt ::= delimiter-stmt
    //                |  simple-notation-stmt
    //                |  coercion-stmt
    //                |  gen-notation-stmt
    // delimiter-stmt ::= 'delimiter' math-string math-string? ';'
    // simple-notation-stmt ::= ('infixl' | 'infixr' | 'prefix') identifier ':'
    //   constant 'prec' precedence-lvl ';'
    // constant ::= math-string
    // precedence-lvl ::= number | 'max'
    // coercion-stmt ::= 'coercion' identifier ':' identifier '>' identifier ';'
    // gen-notation-stmt ::= 'notation' identifier (type-binder)* ':'
    //   type '=' prec-constant (notation-literal)* ';'
    // notation-literal ::= prec-constant | identifier
    // prec-constant ::= '(' constant ':' precedence-lvl ')'
    // 
    //
    // 
    // inout-stmt ::= input-stmt | output-stmt
    // input-stmt ::= 'input' input-kind ':' (identifier | math-string)* ';'
    // output-stmt ::= 'output' output-kind ':' (identifier | math-string)* ';'
    // input-kind ::= identifier
    // output-kind ::= identifier
  }
});
