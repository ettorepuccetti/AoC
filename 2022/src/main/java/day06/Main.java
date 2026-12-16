package day06;

import com.ettore.pi.FileReader;

import java.util.List;

public class Main {
    public static void main(String[] args) {
        firstResolver();
        secondResolver();
    }

    static void firstResolver() {
        List<String> inputLines = FileReader.readFile("day06/input.txt");
        String inputLine = inputLines.getFirst();
        final int STRING_LENGTH = 4;
        int index = STRING_LENGTH;
        SubstringIterator substringIterator = new SubstringIteratorImpl(inputLine, STRING_LENGTH);
        while (substringIterator.hasMore()) {
            String nextSubstring = substringIterator.getNext();
            if (checkAllDifferent(nextSubstring)) {
                System.out.println("First problem: " + index);
                return;
            }
            index++;
        }
    }

    static void secondResolver() {
        List<String> inputLines = FileReader.readFile("day06/input.txt");
        String inputLine = inputLines.getFirst();
        final int STRING_LENGTH = 14;
        int index = STRING_LENGTH;
        SubstringIterator substringIterator = new SubstringIteratorImpl(inputLine, STRING_LENGTH);
        while (substringIterator.hasMore()) {
            String nextSubstring = substringIterator.getNext();
            if (checkAllDifferent(nextSubstring)) {
                System.out.println("Second problem: " + index);
                return;
            }
            index++;
        }
    }

    static boolean checkAllDifferent(String input) {
        for (int i = 0; i < input.length(); i++) {
            Character charToCompare = input.charAt(i);
            for (int j = i + 1; j < input.length(); j++) {
                if (charToCompare.equals(input.charAt(j))) {
                    return false;
                }
            }
        }
        return true;
    }
}
