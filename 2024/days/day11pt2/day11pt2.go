package day11pt2

import (
	"fmt"
	"strconv"
	"strings"

	"github.com/JacobMuchow/AdventOfCode/2024/utils"
	"github.com/JacobMuchow/AdventOfCode/2024/utils/tree"
)

type NodeCtx struct {
	Value string
	Depth int
}

type Tree = tree.Tree[NodeCtx]
type Node = tree.TreeNode[NodeCtx]

const MAX_DEPTH = 25

func Run() {
	lines := utils.ReadLinesFromFile("resources/day11_input.txt")
	stoneTree := initTree(lines[0])

	for _, child := range stoneTree.Base.Children {
		fmt.Printf("%s\n", child.Value.Value)
	}

	// DFS
	queue := stoneTree.Base.Children

	for {
		if len(queue) <= 0 {
			break
		}

		node := queue[0]
		queue = queue[1:]
		value := node.Value.Value
		depth := node.Value.Depth

		// Rule 1
		if value == "0" {
			// Just replace current with "1" and re-enqueue
			node.Value.Value = "1"
			node.Value.Depth += 1
			queue = append([]*Node{node}, queue...)
			continue
		}

		// Rule 2
		numDigits := len(value)
		if numDigits%2 == 0 {
			stoneA := value[:numDigits/2]
			stoneB := value[numDigits/2:]

			// Clean up the preceding 0's.
			stoneA = strconv.Itoa(utils.ParseInt(stoneA))
			stoneB = strconv.Itoa(utils.ParseInt(stoneB))

			nodeA := node.AddChild(NodeCtx{stoneA, depth + 1})
			nodeB := node.AddChild(NodeCtx{stoneB, depth + 1})
			queue = append([]*Node{nodeA, nodeB}, queue...)
			continue
		}

		// Rule 3
		// Update in place.
		newValue := utils.ParseInt(value) * 2024
		node.Value.Value = strconv.Itoa(newValue)
		node.Value.Depth += 1
		queue = append([]*Node{node}, queue...)
	}

	// for i := range 20 {
	// 	fmt.Printf("(%d):", i)
	// 	stones.PrintValues(" ")
	// 	stones = blink(stones)
	// }

	// distinct := make(map[string]int)
	// cur := stones.First()
	// for cur != stones.Tail {
	// 	count, ok := distinct[cur.Value]
	// 	if !ok {
	// 		count = 0
	// 	}
	// 	distinct[cur.Value] = count + 1
	// 	cur = cur.Next
	// }

	// sorted := slices.SortedFunc(maps.Keys(distinct), func(a string, b string) int {
	// 	return distinct[a] - distinct[b]
	// })

	// fmt.Println("\nNum stones:", stones.Len())
	// fmt.Println("Distinct counts:")
	// for _, k := range sorted {
	// 	fmt.Printf("%s: %d\n", k, distinct[k])
	// }
}

func initTree(line string) *Tree {
	stones := strings.Fields(line)

	tree := tree.New[NodeCtx]()
	tree.Base.Value = NodeCtx{
		Value: "Root",
		Depth: -1,
	}

	for _, stone := range stones {
		tree.Base.AddChild(NodeCtx{
			Value: stone,
			Depth: 0,
		})
	}

	return tree
}

// func blink(stones *StoneList) *StoneList {
// 	cur := stones.First()

// 	for cur != stones.Tail {
// 		stone := cur.Value

// 		// Rule 1
// 		if stone == "0" {
// 			cur.Value = "1"
// 			cur = cur.Next
// 			continue
// 		}

// 		// Rule 2
// 		numDigits := len(stone)
// 		if numDigits%2 == 0 {
// 			stoneA := stone[:numDigits/2]
// 			stoneB := stone[numDigits/2:]

// 			// Clean up the preceding 0's.
// 			stoneA = strconv.Itoa(utils.ParseInt(stoneA))
// 			stoneB = strconv.Itoa(utils.ParseInt(stoneB))

// 			cur.Value = stoneA
// 			newStone := stones.Insert(stoneB, cur)
// 			cur = newStone.Next
// 			continue
// 		}

// 		// Rule 3
// 		value := utils.ParseInt(stone) * 2024
// 		cur.Value = strconv.Itoa(value)
// 		cur = cur.Next
// 	}

// 	return stones
// }
