package day06;

public class SubstringIteratorImpl implements SubstringIterator {
    final private String input;
    private final int stringLength;
    private int index;

    public SubstringIteratorImpl(String input, int stringLength) {
        this.input = input;
        this.index = stringLength;
        this.stringLength = stringLength;
    }

    @Override
    public String getNext() {
        String result = this.input.substring(index - this.stringLength, index);
        this.index++;
        return result;
    }

    @Override
    public boolean hasMore() {
        return this.index < this.input.length();
    }
}
