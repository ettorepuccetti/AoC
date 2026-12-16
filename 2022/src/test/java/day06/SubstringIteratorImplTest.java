package day06;

import org.junit.Test;

import static org.junit.Assert.*;

public class SubstringIteratorImplTest {

    @Test
    public void getNext() {
        ///given
        SubstringIterator substringIterator = new SubstringIteratorImpl("abcdef", 4);

        //when
        String result = substringIterator.getNext();

        //then
        assertEquals("abcd", result);

        //when2
        result = substringIterator.getNext();

        //then2
        assertEquals("bcde", result);

    }

    @Test
    public void hasMore() {
        ///given
        SubstringIterator substringIterator = new SubstringIteratorImpl("abcde", 4);

        //when
        boolean result = substringIterator.hasMore();

        //then
        assertTrue(result);

        //when2
        substringIterator.getNext();
        result = substringIterator.hasMore();

        //then
        assertFalse(result);
    }
}