from unittest import TestCase

from tree_sitter import Language, Parser
import tree_sitter_mm0


class TestLanguage(TestCase):
    def test_can_load_grammar(self):
        try:
            Parser(Language(tree_sitter_mm0.language()))
        except Exception:
            self.fail("Error loading Metamath Zero grammar")
