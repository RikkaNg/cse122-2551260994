"use strict";

const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const keypadEl = document.getElementById("keypad");

const OPERATORS = new Set(["+", "−", "×", "÷"]);

let currentExpression = "";
let justEvaluated = false;

/**
 * Tách chuỗi biểu thức thành danh sách token hợp lệ (không dùng eval).
 * @param {string} raw
 * @returns {Array<{type: string, value: string|number}>}
 */
function tokenize(raw) {
    const tokens = [];
    const text = raw.replace(/\s+/g, "");
    let i = 0;

    while (i < text.length) {
        const ch = text[i];

        if ((ch >= "0" && ch <= "9") || ch === ".") {
            let numStr = "";
            let dotCount = 0;
            while (i < text.length && ((text[i] >= "0" && text[i] <= "9") || text[i] === ".")) {
                if (text[i] === ".") {
                    dotCount += 1;
                    if (dotCount > 1) {
                        throw new Error("Số thập phân không hợp lệ");
                    }
                }
                numStr += text[i];
                i += 1;
            }
            if (numStr === ".") {
                throw new Error("Biểu thức không hợp lệ");
            }
            tokens.push({ type: "number", value: Number(numStr) });
            continue;
        }

        if (ch === "+" || ch === "−" || ch === "-" || ch === "×" || ch === "*" || ch === "÷" || ch === "/") {
            const normalized = ch === "−" ? "-" : ch === "×" ? "*" : ch === "÷" ? "/" : ch;
            tokens.push({ type: "op", value: normalized });
            i += 1;
            continue;
        }

        if (ch === "%" || ch === "(" || ch === ")") {
            tokens.push({ type: ch, value: ch });
            i += 1;
            continue;
        }

        throw new Error("Ký tự không hợp lệ");
    }

    return tokens;
}

/**
 * Bộ phân tích cú pháp đệ quy (Recursive Descent Parser) tính biểu thức an toàn.
 * Hỗ trợ: +, -, *, /, dấu âm/dương, ngoặc đơn (...), phần trăm hậu tố (%).
 * @param {string} raw
 * @returns {number}
 */
function evaluateSafe(raw) {
    const tokens = tokenize(raw);
    if (tokens.length === 0) {
        return 0;
    }

    let pos = 0;
    const peek = () => tokens[pos];
    const consume = () => {
        const token = tokens[pos];
        pos += 1;
        return token;
    };

    function parseExpression() {
        let left = parseTerm();
        while (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
            const op = consume().value;
            const right = parseTerm();
            left = op === "+" ? left + right : left - right;
        }
        return left;
    }

    function parseTerm() {
        let left = parseUnary();
        while (peek() && peek().type === "op" && (peek().value === "*" || peek().value === "/")) {
            const op = consume().value;
            const right = parseUnary();
            if (op === "/") {
                if (right === 0) {
                    throw new Error("Chia cho 0");
                }
                left /= right;
            } else {
                left *= right;
            }
        }
        return left;
    }

    function parseUnary() {
        if (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
            const op = consume().value;
            const val = parseUnary();
            return op === "-" ? -val : val;
        }
        return parsePostfix();
    }

    function parsePostfix() {
        let value = parsePrimary();
        while (peek() && peek().type === "%") {
            consume();
            value /= 100;
        }
        return value;
    }

    function parsePrimary() {
        const token = peek();
        if (!token) {
            throw new Error("Biểu thức chưa hoàn chỉnh");
        }
        if (token.type === "number") {
            consume();
            return token.value;
        }
        if (token.type === "(") {
            consume();
            const inner = parseExpression();
            if (!peek() || peek().type !== ")") {
                throw new Error("Thiếu dấu đóng ngoặc");
            }
            consume();
            return inner;
        }
        throw new Error("Biểu thức không hợp lệ");
    }

    const result = parseExpression();
    if (pos < tokens.length) {
        throw new Error("Biểu thức không hợp lệ");
    }
    if (!Number.isFinite(result)) {
        throw new Error("Kết quả vượt giới hạn");
    }

    return Number(result.toPrecision(12));
}

/**
 * Định dạng hiển thị biểu thức có khoảng trắng quanh toán tử cho dễ đọc.
 * @param {string} expr
 * @returns {string}
 */
function formatDisplay(expr) {
    return expr.replace(/([+−×÷])/g, " $1 ").replace(/\s+/g, " ").trim();
}

/**
 * Cập nhật màn hình hiển thị.
 * @param {string} [resultText]
 */
function updateScreen(resultText) {
    expressionEl.textContent = formatDisplay(currentExpression);
    if (resultText !== undefined) {
        resultEl.textContent = resultText;
    } else {
        resultEl.textContent = currentExpression === "" ? "0" : formatDisplay(currentExpression);
    }
}

/**
 * Chèn ngoặc mở hoặc ngoặc đóng thông minh.
 */
function handleParenthesis() {
    if (justEvaluated) {
        currentExpression = "";
        justEvaluated = false;
    }

    const openCount = (currentExpression.match(/\(/g) || []).length;
    const closeCount = (currentExpression.match(/\)/g) || []).length;
    const lastChar = currentExpression.slice(-1);

    const canClose =
        openCount > closeCount &&
        lastChar !== "" &&
        !OPERATORS.has(lastChar) &&
        lastChar !== "(";

    if (canClose) {
        currentExpression += ")";
    } else {
        if (lastChar !== "" && (/[0-9)%]/.test(lastChar))) {
            currentExpression += "×(";
        } else {
            currentExpression += "(";
        }
    }

    updateScreen();
}

/**
 * Xử lý nhập số, dấu chấm hoặc toán tử.
 * @param {string} value
 */
function handleInput(value) {
    if (justEvaluated) {
        if (OPERATORS.has(value) || value === "%") {
            justEvaluated = false;
        } else {
            currentExpression = "";
            justEvaluated = false;
        }
    }

    const lastChar = currentExpression.slice(-1);

    if (OPERATORS.has(value)) {
        if (currentExpression === "" && value !== "−") {
            return;
        }
        if (OPERATORS.has(lastChar)) {
            currentExpression = currentExpression.slice(0, -1) + value;
            updateScreen();
            return;
        }
    }

    if (value === ".") {
        const lastNumber = currentExpression.split(/[+−×÷()%]/).pop() || "";
        if (lastNumber.includes(".")) {
            return;
        }
        if (lastNumber === "") {
            currentExpression += "0.";
            updateScreen();
            return;
        }
    }

    currentExpression += value;
    updateScreen();
}

/**
 * Xóa sạch màn hình.
 */
function handleClear() {
    currentExpression = "";
    justEvaluated = false;
    updateScreen("0");
}

/**
 * Xóa 1 ký tự cuối (hỗ trợ phím Backspace).
 */
function handleBackspace() {
    if (justEvaluated) {
        handleClear();
        return;
    }
    currentExpression = currentExpression.slice(0, -1);
    updateScreen();
}

/**
 * Tính và hiển thị kết quả biểu thức hiện tại.
 */
function handleEvaluate() {
    if (currentExpression.trim() === "") {
        return;
    }

    try {
        const value = evaluateSafe(currentExpression);
        const formattedExpr = formatDisplay(currentExpression);
        expressionEl.textContent = formattedExpr;
        resultEl.textContent = String(value);
        currentExpression = String(value);
        justEvaluated = true;
    } catch (error) {
        expressionEl.textContent = formatDisplay(currentExpression);
        resultEl.textContent = error.message === "Chia cho 0" ? "Lỗi: Chia 0" : "Lỗi cú pháp";
        currentExpression = "";
        justEvaluated = true;
    }
}

keypadEl.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) {
        return;
    }

    const { action, value } = button.dataset;
    if (action === "clear") {
        handleClear();
    } else if (action === "paren") {
        handleParenthesis();
    } else if (action === "evaluate") {
        handleEvaluate();
    } else if (action === "input" && value) {
        handleInput(value);
    }
});

document.addEventListener("keydown", (event) => {
    const key = event.key;

    if ((key >= "0" && key <= "9") || key === "." || key === "%") {
        handleInput(key);
    } else if (key === "+") {
        handleInput("+");
    } else if (key === "-") {
        handleInput("−");
    } else if (key === "*") {
        handleInput("×");
    } else if (key === "/") {
        event.preventDefault();
        handleInput("÷");
    } else if (key === "(" || key === ")") {
        handleParenthesis();
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        handleEvaluate();
    } else if (key === "Backspace") {
        handleBackspace();
    } else if (key === "Escape" || key === "Delete") {
        handleClear();
    }
});
