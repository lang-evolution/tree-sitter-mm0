import io.github.treesitter.jtreesitter.Language;
import io.github.treesitter.jtreesitter.mm0.TreeSitterMm0;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;

public class TreeSitterMm0Test {
    @Test
    public void testCanLoadLanguage() {
        assertDoesNotThrow(() -> new Language(TreeSitterMm0.language()));
    }
}
