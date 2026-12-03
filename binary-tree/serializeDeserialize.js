/**
 * Design an algorithm to serialize and deserialize a binary tree.
 */

function serialize(root) {
  const data = [];
  const traversal = (node) => {
    if (!node) {
      data.push(null);
      return;
    }
    data.push(node.val);
    traversal(node.left);
    traversal(node.right);
  };
  traversal(root);
  return data;
}

function deserialize(data) {
  let index = 0;
  const buildTree = () => {
    if (data[index] === null) {
      index++;
      return null;
    }
    const node = new TreeNode(data[index]);
    index++;
    node.left = buildTree();
    node.right = buildTree();
    return node;
  };
  return buildTree();
}

function TreeNode(val) {
  this.val = val;
  this.left = this.right = null;
}
