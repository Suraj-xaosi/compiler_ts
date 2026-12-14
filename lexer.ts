
enum TokenType {
  NUMBER = "NUMBER",
  PLUS = "PLUS",
  MINUS = "MINUS",
  STAR = "STAR",
  SLASH = "SLASH",
  LPAREN = "LPAREN",
  RPAREN = "RPAREN",
  EOF = "EOF",
}

interface Token {
  type: TokenType;
  literal: string;
  lineNumber: number;
}

class Lexer {
  input: string;
  tokens: Token[] = [];
  currentPos: number = 0;
  line: number = 1;

  constructor(input: string) {
    this.input = input;
  }

  public scanTokens(): Token[] | Error {
    while (this.currentPos < this.input.length) {
      const char: string = this.input[this.currentPos];

      switch (char) {
        case " ":
        case "\t":
        case "\r":
          this.currentPos += 1;
          break;

        case "\n":
          this.currentPos += 1;
          this.line += 1;
          break;

        case "+":
          this.addToken(TokenType.PLUS, 1);
          break;

        case "-":
          this.addToken(TokenType.MINUS, 1);
          break;

        case "*":
          this.addToken(TokenType.STAR, 1);
          break;

        case "/":
          this.addToken(TokenType.SLASH, 1);
          break;

        case "(":
          this.addToken(TokenType.LPAREN, 1);
          break;

        case ")":
          this.addToken(TokenType.RPAREN, 1);
          break;

        default: {
          if (this.isDigit(char)) {
            const length = this.scanNumberLen();
            this.addToken(TokenType.NUMBER, length);
          } else {
            return new Error(`Unexpected character '${char}' at line ${this.line}`);
          }
          break;
        }
      }
    }


    this.tokens.push({
      type: TokenType.EOF,
      literal: "",
      lineNumber: this.line,
    });

    return this.tokens;
  }




  private addToken(type: TokenType, len: number): void {
    const start = this.currentPos;
    this.currentPos += len;

    this.tokens.push({
      type: type,
      literal: this.input.slice(start, this.currentPos),
      lineNumber: this.line,
    });
  }

  private scanNumberLen(): number {

    let end = this.currentPos;
    while (end < this.input.length && this.isDigit(this.input[end])) {
      end++;
    }
    return end - this.currentPos;

  }

  private isDigit(c: string): boolean {
    return c >= "0" && c <= "9";
  }
}

// --- Test karne ke liye ---
const lexer = new Lexer("10 + 25 * (3 - 1)");
const result = lexer.scanTokens();

if (result instanceof Error) {
  console.error(result.message);
} else {
  console.log(result);
}
