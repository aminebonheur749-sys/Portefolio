// parser.js
// Ce fichier contient des fonctions d'analyse syntaxique avancées pour les expressions mathématiques

class ExpressionParser {
    constructor() {
        this.operators = {
            '+': { precedence: 1, associativity: 'left' },
            '-': { precedence: 1, associativity: 'left' },
            '*': { precedence: 2, associativity: 'left' },
            '/': { precedence: 2, associativity: 'left' },
            '^': { precedence: 3, associativity: 'right' }
        };

        this.functions = [
            'sin', 'cos', 'tan', 'sinDeg', 'cosDeg', 'tanDeg',
            'sqrt', 'log', 'ln', 'exp', 'factorial'
        ];
    }

    // Convertit une expression infixe en notation postfixe (RPN)
    toPostfix(expression) {
        const output = [];
        const operatorStack = [];

        // Tokenize l'expression
        const tokens = this.tokenize(expression);

        for (const token of tokens) {
            if (this.isNumber(token)) {
                output.push(token);
            } else if (this.isFunction(token)) {
                operatorStack.push(token);
            } else if (token === '(') {
                operatorStack.push(token);
            } else if (token === ')') {
                while (operatorStack.length > 0 && operatorStack[operatorStack.length - 1] !== '(') {
                    output.push(operatorStack.pop());
                }
                operatorStack.pop(); // Retirer '('
                if (operatorStack.length > 0 && this.isFunction(operatorStack[operatorStack.length - 1])) {
                    output.push(operatorStack.pop());
                }
            } else if (this.isOperator(token)) {
                while (
                    operatorStack.length > 0 &&
                    operatorStack[operatorStack.length - 1] !== '(' &&
                    (
                        this.operators[operatorStack[operatorStack.length - 1]].precedence > this.operators[token].precedence ||
                        (
                            this.operators[operatorStack[operatorStack.length - 1]].precedence === this.operators[token].precedence &&
                            this.operators[token].associativity === 'left'
                        )
                    )
                ) {
                    output.push(operatorStack.pop());
                }
                operatorStack.push(token);
            }
        }

        while (operatorStack.length > 0) {
            output.push(operatorStack.pop());
        }

        return output;
    }

    // Tokenize une expression mathématique
    tokenize(expression) {
        const tokens = [];
        let currentToken = '';

        for (let i = 0; i < expression.length; i++) {
            const char = expression[i];

            if (char === ' ') {
                continue; // Ignorer les espaces
            }

            if (this.isDigit(char) || char === '.') {
                currentToken += char;
            } else {
                if (currentToken !== '') {
                    tokens.push(currentToken);
                    currentToken = '';
                }

                if (this.isOperator(char) || char === '(' || char === ')') {
                    tokens.push(char);
                } else {
                    // Vérifier les fonctions et constantes
                    const remaining = expression.substring(i);
                    let found = false;

                    for (const func of this.functions) {
                        if (remaining.startsWith(func)) {
                            tokens.push(func);
                            i += func.length - 1;
                            found = true;
                            break;
                        }
                    }

                    if (!found) {
                        // Vérifier les constantes
                        if (remaining.startsWith('pi')) {
                            tokens.push(Math.PI.toString());
                            i += 1;
                        } else if (remaining.startsWith('e')) {
                            tokens.push(Math.E.toString());
                        } else {
                            // Si ce n'est pas une fonction reconnue, traiter comme une variable
                            tokens.push(char);
                        }
                    }
                }
            }
        }

        if (currentToken !== '') {
            tokens.push(currentToken);
        }

        return tokens;
    }

    isDigit(char) {
        return /[0-9]/.test(char);
    }

    isNumber(token) {
        return !isNaN(parseFloat(token)) && isFinite(token);
    }

    isOperator(token) {
        return token in this.operators;
    }

    isFunction(token) {
        return this.functions.includes(token);
    }

    // Évalue une expression en notation postfixe
    evaluatePostfix(postfix, variables = {}) {
        const stack = [];

        for (const token of postfix) {
            if (this.isNumber(token)) {
                stack.push(parseFloat(token));
            } else if (this.isOperator(token)) {
                const b = stack.pop();
                const a = stack.pop();

                switch (token) {
                    case '+':
                        stack.push(a + b);
                        break;
                    case '-':
                        stack.push(a - b);
                        break;
                    case '*':
                        stack.push(a * b);
                        break;
                    case '/':
                        if (b === 0) throw new Error('Division par zéro');
                        stack.push(a / b);
                        break;
                    case '^':
                        stack.push(Math.pow(a, b));
                        break;
                }
            } else if (this.isFunction(token)) {
                const arg = stack.pop();

                switch (token) {
                    case 'sin':
                        stack.push(Math.sin(arg));
                        break;
                    case 'cos':
                        stack.push(Math.cos(arg));
                        break;
                    case 'tan':
                        stack.push(Math.tan(arg));
                        break;
                    case 'sinDeg':
                        stack.push(Math.sin(arg * Math.PI / 180));
                        break;
                    case 'cosDeg':
                        stack.push(Math.cos(arg * Math.PI / 180));
                        break;
                    case 'tanDeg':
                        stack.push(Math.tan(arg * Math.PI / 180));
                        break;
                    case 'sqrt':
                        if (arg < 0) throw new Error('Racine carrée d\'un nombre négatif');
                        stack.push(Math.sqrt(arg));
                        break;
                    case 'log':
                        if (arg <= 0) throw new Error('Logarithme d\'un nombre non positif');
                        stack.push(Math.log10(arg));
                        break;
                    case 'ln':
                        if (arg <= 0) throw new Error('Logarithme naturel d\'un nombre non positif');
                        stack.push(Math.log(arg));
                        break;
                    case 'exp':
                        stack.push(Math.exp(arg));
                        break;
                    case 'factorial':
                        if (arg < 0 || !Number.isInteger(arg)) throw new Error('Factorielle d\'un nombre non entier positif');
                        let result = 1;
                        for (let i = 2; i <= arg; i++) result *= i;
                        stack.push(result);
                        break;
                }
            } else if (token in variables) {
                stack.push(variables[token]);
            } else {
                throw new Error(`Variable ou fonction inconnue: ${token}`);
            }
        }

        if (stack.length !== 1) {
            throw new Error('Expression invalide');
        }

        return stack[0];
    }

    // Évalue une expression infixe directement
    evaluateInfix(expression, variables = {}) {
        const postfix = this.toPostfix(expression);
        return this.evaluatePostfix(postfix, variables);
    }
}

// Exporter pour utilisation dans d'autres fichiers
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ExpressionParser;
}