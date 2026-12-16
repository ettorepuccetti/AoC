package day06;

import org.junit.Test;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public class MainTest {

    @Test
    public void checkAllDifferent_true() {
        //given
        String input = "abcd";

        //when
        boolean result = Main.checkAllDifferent(input);

        //then
        assertTrue(result);
    }

    @Test
    public void checkAllDifferent_false() {
        //given
        String input = "abca";

        //when
        boolean result = Main.checkAllDifferent(input);

        //then
        assertFalse(result);
    }


}