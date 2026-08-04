# def fact(a):
#     if a<0:
#         print("fact of negative no is zero.")
#     result= 1
#     for i in range(1, a+1):
#         result= result* i
#     return result
# print(fact(5))

#your task is to make a simple calcutor using fucntions 
# add(n1,n2)
# sub(n1,n2)
# multiply(n1,n2)
# div(n1,n2)
# mod(n1,n2)

#jb b hum add fucntion call krengy ye add krega jb hum subtract call krengy to ye subtract krega. 

# def calculator():
#     n1= float(input("enter first number:"))
#     n2= float(input("enter sec number:"))
#     operator= input( "enter operator")

#     if operator == '+':
#         print(n1+n2)
#     elif operator == '-':
#         print(n1-n2)
#     elif operator == '*':
#         print(n1*n2)
#     elif operator == '/':
#         print(n1/n2)
#     elif operator =='%':
#         print(n1%n2)
#     else:
#         print("invalid input")

# calculator()



#when we will use forloop and when we will use while loop


# num1 = int(input("enter first num:"))
# num2 = int(input("enter second num:"))
# for i in range(1 , num2+1):
#    result = num1 * i
#  print(num1, " * " , i , " = " , result)

# DSA practice 

# numbers = [ 20, 25, 30, 35, 30, 40]
# dublicate = None
# for i in range (len(numbers)):
#     for j in range (i+1, len(numbers)):
#         if numbers[i] == numbers[j]:
#             dublicate = numbers[i]
#             break
# for i in range (len(numbers)):
#     if numbers[i] == dublicate:
#         print(i)

# apple_stock = [300, 400, 350, 250, 400]
# print(apple_stock[0])
# print(apple_stock[2])
# for i in range(len(apple_stock)):
#     if apple_stock[i] == 350:
#         print ([i])

# expenses = [2200, 2350, 2600, 2130, 2190]
# print("1. Extra spent in February:", expenses[1] - expenses[0])
# print("2. First quarter total:", expenses[0] + expenses[1] + expenses[2])
# if 2000 in expenses:
#     print("3. Yes, you spent exactly 2000 dollars.")
# else:
#     print("3. No, you did not spend exactly 2000 dollars.")
# expenses.append(1980)
# print("4. After adding June expense:", expenses)
# expenses[3] = expenses[3] - 200
# print("5. After April refund:", expenses)

# #Linked list
# class Node:
#     def __init__(self, data=None, next=None):
#         self.data = data
#         self.next = next


# class Linklist:
#     def __init__(self):
#         self.head = None

#     # Insert at beginning
#     def insert_at_begning(self, data):
#         node = Node(data, self.head)
#         self.head = node

#     # Print linked list
#     def print(self):
#         if self.head is None:
#             print("Linked list is empty")
#             return

#         itr = self.head
#         llstr = ""

#         while itr:
#             llstr += str(itr.data) + "-->"
#             itr = itr.next

#         print(llstr)
#         #inset at end 
#     def insert_at_end(self, data):
#         if self.head is None:
#             self.head = Node(data, None)
#             return

#         itr = self.head
#         while itr.next:
#             itr = itr.next
#         itr.next = Node(data, None)
#     #insert value
#     def insert_value(self,data_list):
#         self.head = None
#         for data in data_list:
#             self.insert_at_end(data)
#     #lenght of link list
#     def get_length(self):
#         count = 0
#         itr= self.head
#         while itr:
#             count += 1
#             itr = itr.next
#             return count

            

# if __name__ == "__main__":
#     ll = Linklist()
#     ll.insert_value(["banana", "apple", "grapes","mango" ])
#     print("length:", ll.get_length())
#     ll.print()


#hash table 
# students = {
#     101: "Ali",
#     102: "Ahmed",
#     103: "Sara"
# }

# # Insert
# students[104] = "Usman"

# # Access
# print("Student 102:", students[102])

# # Search
# target = 104

# if target in students:
#     print("Found:", students[target])
# else:
#     print("Not found")

# # Delete
# students.pop(101)

# # Print complete dictionary
# for student_id, name in students.items():
#     print(student_id, ":", name)  



#Queue
# wmt_stock_price_queue = []
# wmt_stock_price_queue.insert(0, 131.10)
# wmt_stock_price_queue.insert(0, 132.12)
# wmt_stock_price_queue.insert(0, 135)
# wmt_stock_price_queue.pop()

# print(wmt_stock_price_queue.pop())

# print(wmt_stock_price_queue.pop())

# from collections import deque

# class Queue:
#     def __init__(self):
#         self.buffer = deque()

#     def enqueue(self, val):
#         self.buffer.appendleft(val)

#     def dequeue(self):
#         return self.buffer.pop()

#     def is_empty(self):
#         return len(self.buffer) == 0

#     def size(self):
#         return len(self.buffer)

# q = Queue()

# q.enqueue({
#     "company" : "wall mart",
#     "timespace" : "30 june",
#     "price" : "1200"
# })
# q.enqueue({
#      "company" : "web development ",
#      "timespace" : "6 june",
#      "price" : "1111"
# })
# q.enqueue({
#     "company" : "web and tec ",
#     "timespace" : "6 march",
#     "price" : "2012"
# })



# print(q.buffer)
# print(q.size())




#Tree
# class TreeNode:
#     def __init__(self, data):
#         self.data = data
#         self.childern = []
#         self.parent = None

#     def add_child(self, child):
#         child.parent = self
#         self.childern.append(child)


# def build_product_tree():
#     root = TreeNode("electronics")
#     laptop = TreeNode("laptop")

#     root.add_child(laptop)

#     return root


# if __name__ == '__main__':
#     root = build_product_tree()

#     print(root.data)
#     print(root.childern[0].data)


#binary search tree
# class Node:
#     def __init__(self, value):
#         self.value = value
#         self.left = None
#         self.right = None


# def insert(root, value):
#     if root is None:
#         return Node(value)

#     if value < root.value:
#         root.left = insert(root.left, value)
#     else:
#         root.right = insert(root.right, value)

#     return root


# def search(root, target):
#     if root is None:
#         return False

#     if root.value == target:
#         return True

#     if target < root.value:
#         return search(root.left, target)

#     return search(root.right, target)


# def inorder(root):
#     if root is not None:
#         inorder(root.left)
#         print(root.value, end=" ")
#         inorder(root.right)


# root = None

# values = [50, 30, 70, 20, 40, 60, 80]

# for value in values:
#     root = insert(root, value)

# print("Sorted values:")
# inorder(root)

# print("\nSearch 60:", search(root, 60))
# print("Search 100:", search(root, 100))



# graph = {
#     "A": ["B", "C"],
#     "B": ["A", "D"],
#     "C": ["A", "D"],
#     "D": ["B", "C"]
# }

# for node, neighbours in graph.items():
#     print(node, "is connected to", neighbours)


