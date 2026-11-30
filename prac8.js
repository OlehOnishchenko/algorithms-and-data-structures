class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

class BinaryTree {
  constructor() {
    this.root = null;
    this.length = 0;
  }

  add(data) {
    let newNode = new Node(data);

    if (this.root === null) {
      this.root = newNode;
      this.length++;
      return;
    }

    let current = this.root;
    while (true) {
      if (data < current.data) {
        if (current.left === null) {
          current.left = newNode;
          this.length++;
          return;
        }
        current = current.left;
      } else {
        if (current.right === null) {
          current.right = newNode;
          this.length++;
          return;
        }
        current = current.right;
      }
    }
  }

  contains(data) {
    let current = this.root;

    while (current !== null) {
      if (data === current.data) {
        return true;
      }
      if (data < current.data) {
        current = current.left;
      } else {
        current = current.right;
      }
    }
    return false;
  }

  findMin() {
    if (this.root === null) {
      return null;
    }
    let current = this.root;
    while (current.left !== null) {
      current = current.left;
    }
    return current.data;
  }

  findMax() {
    if (this.root === null) {
      return null;
    }
    let current = this.root;
    while (current.right !== null) {
      current = current.right;
    }
    return current.data;
  }

  count() {
    return this.length;
  }

  printAll() {
    let result = [];
    this._inOrder(this.root, result);
    console.log(result.join(", "));
  }

  _inOrder(node, result) {
    if (node !== null) {
      this._inOrder(node.left, result);
      result.push(node.data);
      this._inOrder(node.right, result);
    }
  }

  remove(data) {
    if (!this.contains(data)) {
      return false;
    }
    this.root = this._removeNode(this.root, data);
    this.length--;
    return true;
  }

  _removeNode(node, data) {
    if (node === null) {
      return null;
    }

    if (data < node.data) {
      node.left = this._removeNode(node.left, data);
      return node;
    } else if (data > node.data) {
      node.right = this._removeNode(node.right, data);
      return node;
    } else {
      if (node.left === null && node.right === null) {
        return null;
      }

      if (node.left === null) {
        return node.right;
      }
      if (node.right === null) {
        return node.left;
      }

      let minRight = node.right;
      while (minRight.left !== null) {
        minRight = minRight.left;
      }
      node.data = minRight.data;
      node.right = this._removeNode(node.right, minRight.data);
      return node;
    }
  }
}

let tree = new BinaryTree();

tree.add(8);
tree.add(3);
tree.add(10);
tree.add(1);
tree.add(6);
tree.add(14);
tree.add(4);
tree.add(7);

tree.printAll();
console.log(tree.count());
console.log(tree.findMin());
console.log(tree.findMax());
console.log(tree.contains(6));
console.log(tree.contains(99));

tree.remove(3);
tree.printAll();
console.log(tree.count());
