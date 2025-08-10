// questions.js
const Questions = {
  "c": [
    { question: "Which function prints formatted output in C?", options:["scanf()","printf()","gets()","puts()"], answer:1 },
    { question: "Which header is required for malloc()?", options:["<stdio.h>","<string.h>","<stdlib.h>","<math.h>"], answer:2 },
    { question: "Which loop executes at least once?", options:["for","while","do-while","foreach"], answer:2 },
    { question: "Which operator gives address of variable?", options:["*","&","%","$"], answer:1 },
    { question: "What type does 'int' specify?", options:["Integer","Float","Character","Double"], answer:0 },
    { question: "Which ends a switch-case branch?", options:["end","break","next","stop"], answer:1 },
    { question: "Which declares array of 10 ints?", options:["int a[10];","int a();","array<int> a(10);","int a{10};"], answer:0 },
    { question: "Which contains strlen()?", options:["<stdio.h>","<string.h>","<stdlib.h>","<ctype.h>"], answer:1 },
    { question: "Which dynamically allocates memory?", options:["alloc()","malloc()","memalloc()","new()"], answer:1 },
    { question: "Which is correct single-line comment in C (C99)?", options:["// comment","/* comment */","# comment","-- comment"], answer:0 }
  ],

  "cpp-procedural": [
    { question: "Typical C++ file extension?", options:[".c",".cpp",".java",".py"], answer:1 },
    { question: "Operator for scope resolution?", options:[":","::",".","->"], answer:1 },
    { question: "Header for cout?", options:["<stdio.h>","<iostream>","<iostream.h>","<io>"], answer:1 },
    { question: "Which compiles C++ code?", options:["python","g++","node","javac"], answer:1 },
    { question: "Function return type for nothing?", options:["void","null","none","empty"], answer:0 },
    { question: "Dereference operator?", options:["&","*","->","%"], answer:1 },
    { question: "STL stands for?", options:["Standard Template Library","Simple Tools Library","System Table List","None"], answer:0 },
    { question: "Container storing key-value pairs?", options:["vector","map","list","stack"], answer:1 },
    { question: "Casts used for runtime type safety?", options:["C-style","reinterpret_cast","static_cast","dynamic_cast"], answer:3 },
    { question: "What is operator overloading?", options:["Change precedence","Define operator for objects","Remove operators","Hide operators"], answer:1 }
  ],

  "cpp-oops": [
    { question: "Encapsulation is?", options:["Hiding internals","Code reuse","Overriding","Formatting"], answer:0 },
    { question: "Inheritance is?", options:["Runtime binding","Extending classes","Encapsulation","Declaration"], answer:1 },
    { question: "Polymorphism means?", options:["Many forms","One form","Data hiding","Type casting"], answer:0 },
    { question: "Keyword to define class?", options:["struct","class","object","module"], answer:1 },
    { question: "Constructor purpose?", options:["Destroy object","Initialize object","Copy object","None"], answer:1 },
    { question: "Runtime polymorphism achieved by?", options:["Overloading","Operator overload","Virtual funcs","Templates"], answer:2 },
    { question: "Access specifier for public?", options:["public","private","protected","internal"], answer:0 },
    { question: "Destructor syntax for class X?", options:["~X()","X~()","destroyX()","del X()"], answer:0 },
    { question: "Use of 'this' pointer?", options:["Refer current object","Global access","Alloc mem","None"], answer:0 },
    { question: "Which hides internal details?", options:["Inheritance","Abstraction","Encapsulation","Polymorphism"], answer:2 }
  ],

  "java": [
    { question: "Java program starts with?", options:["main()","public static void main(String[] args)","start()","init()"], answer:1 },
    { question: "Platform running bytecode?", options:["JVM","JRE","JDK","None"], answer:0 },
    { question: "Keyword for inheritance?", options:["implements","extends","inherits","uses"], answer:1 },
    { question: "Collection allowing duplicates?", options:["Set","List","Map","None"], answer:1 },
    { question: "Interface is?", options:["Concrete class","Abstract contract","Type","Memory manager"], answer:1 },
    { question: "Create new object with?", options:["create","new","make","construct"], answer:1 },
    { question: "Unchecked exception example?", options:["IOException","RuntimeException","SQLException","ClassNotFoundException"], answer:1 },
    { question: "Not a primitive type?", options:["int","boolean","String","double"], answer:2 },
    { question: "Garbage collector purpose?", options:["Allocate mem","Clean mem","Run program","Debugger"], answer:1 },
    { question: "Package for ArrayList?", options:["java.util","java.lang","java.io","java.collection"], answer:0 }
  ],

  "python": [
    { question: "Python file extension?", options:[".py",".java",".txt",".p"], answer:0 },
    { question: "Define function in Python?", options:["function f():","def f():","fun f():","def: f()"], answer:1 },
    { question: "Immutable type?", options:["list","dict","tuple","set"], answer:2 },
    { question: "Print in Python 3?", options:["echo()","print()","printf()","cout"], answer:1 },
    { question: "Exception handling keywords?", options:["try/except","try/catch","catch/except","handle"], answer:0 },
    { question: "List comprehension example?", options:["[x for x in xs]","{x for x in xs}","(x for x in xs)","list(x)"], answer:0 },
    { question: "Keyword to create class?", options:["struct","class","type","defclass"], answer:1 },
    { question: "Add item to end of list?", options:["append()","add()","push()","insertLast()"], answer:0 },
    { question: "Open file for writing?", options:["open('f','r')","open('f','w')","read('f')","file('f','w')"], answer:1 },
    { question: "Identity operator?", options:["==","is","=","!=="], answer:1 }
  ],

  "sql": [
    { question: "Retrieve data with?", options:["GET","SELECT","FETCH","OPEN"], answer:1 },
    { question: "Filter rows using?", options:["WHERE","GROUP BY","ORDER BY","HAVING"], answer:0 },
    { question: "Add rows with?", options:["ADD","INSERT INTO","CREATE","NEW ROW"], answer:1 },
    { question: "Aggregate row count?", options:["SUM()","COUNT()","AVG()","MIN()"], answer:1 },
    { question: "Sort results using?", options:["ORDER BY","SORT BY","GROUP BY","ARRANGE"], answer:0 },
    { question: "Create table with?", options:["MAKE TABLE","NEW TABLE","CREATE TABLE","TABLE CREATE"], answer:2 },
    { question: "Drop table command?", options:["DELETE TABLE","REMOVE TABLE","DROP TABLE","TRUNCATE TABLE"], answer:2 },
    { question: "Ensure uniqueness?", options:["INDEX","UNIQUE","PRIMARY KEY","CONSTRAINT"], answer:1 },
    { question: "Inner join returns?", options:["All rows","Non-matching","Matching rows only","No rows"], answer:2 },
    { question: "Filter grouped results with?", options:["WHERE","HAVING","GROUP BY","ORDER BY"], answer:1 }
  ],

  "react": [
    { question: "React was created by?", options:["Google","Facebook (Meta)","Microsoft","Apple"], answer:1 },
    { question: "Hook for state?", options:["useEffect","useState","useRef","useMemo"], answer:1 },
    { question: "JSX stands for?", options:["JavaScript XML","Java Simple XML","JustScript X","None"], answer:0 },
    { question: "Parent->child pass data via?", options:["state","props","context","ref"], answer:1 },
    { question: "Prop to identify list items?", options:["id","key","index","name"], answer:1 },
    { question: "Runs after render in functional components?", options:["componentDidMount","useLayoutEffect","useEffect","useMemo"], answer:2 },
    { question: "Virtual DOM is?", options:["Real DOM","In-memory DOM copy","Browser DOM","CSS DOM"], answer:1 },
    { question: "Create react app command (CRA)?", options:["npx create-react-app myapp","npm start react","npm create react","npx react-create"], answer:0 },
    { question: "Hook for memoizing a computed value?", options:["useMemo","useCallback","useRef","useState"], answer:0 },
    { question: "Controlled input uses?", options:["ref","state & onChange","no onChange","both"], answer:1 }
  ]
};
