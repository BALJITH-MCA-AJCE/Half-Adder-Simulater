
// NODE CLASS

class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

// LINKED LIST CLASS

class LinkedList {

    constructor() {
        this.head = new Node(0);
    }

    // Update existing node
    update(value) {
        this.head.data = value;
    }

    // Get current value
    getValue() {
        return this.head.data;
    }

    // Display linked list
    display(id) {

        document.getElementById(id).innerHTML =
            '<span class="node">' +
            this.head.data +
            '</span>' +
            '<span class="arrow"> → NULL</span>';
    }

}

// CREATE FOUR LINKED LISTS

const A = new LinkedList();
const B = new LinkedList();
const SUM = new LinkedList();
const CARRY = new LinkedList();

// INPUT TOGGLE

function toggleA() {

    A.update(A.getValue() === 0 ? 1 : 0);

    calculate();
}

function toggleB() {

    B.update(B.getValue() === 0 ? 1 : 0);

    calculate();
}

// HALF ADDER LOGIC

function calculate() {

    let a = A.getValue();
    let b = B.getValue();

    // XOR operation
    let sum = a ^ b;

    // AND operation
    let carry = a & b;

    // Update output nodes

    SUM.update(sum);
    CARRY.update(carry);

    // Display values

    document.getElementById("a").innerText = a;
    document.getElementById("b").innerText = b;

    document.getElementById("sum").innerText = sum;
    document.getElementById("carry").innerText = carry;

    // Display linked lists

    A.display("listA");
    B.display("listB");
    SUM.display("listSum");
    CARRY.display("listCarry");

}

// RESET

function reset() {

    A.update(0);
    B.update(0);
    SUM.update(0);
    CARRY.update(0);

    calculate();
}

// INITIALIZE

calculate();
