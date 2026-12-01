package tree

type Tree[T any] struct {
	Base *TreeNode[T]
}

type TreeNode[T any] struct {
	Value    T
	Parent   *TreeNode[T]
	Children []*TreeNode[T]
}

func New[T any]() *Tree[T] {
	tree := &Tree[T]{}
	tree.Base = &TreeNode[T]{}
	return tree
}

func (node *TreeNode[T]) AddChild(value T) *TreeNode[T] {
	child := &TreeNode[T]{Value: value}
	node.Children = append(node.Children, child)
	return child
}

func (node *TreeNode[T]) AddChildrenFromValues(values []T) []*TreeNode[T] {
	newChildren := make([]*TreeNode[T], len(values))

	for i, value := range values {
		newChildren[i] = &TreeNode[T]{Value: value}
	}

	node.Children = append(node.Children, newChildren...)
	return newChildren
}
