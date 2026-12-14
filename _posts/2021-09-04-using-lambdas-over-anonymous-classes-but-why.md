---
title: "Using lambdas over anonymous classes, but why?"
subtitle: "Joshua Bloch says to prefer lambdas. It took me a while to understand why."
kind: Note
tags: [java, effective-java, clean-code]
image: /assets/images/lambdas/hero.svg
image_alt: "The same comparator written three ways, shrinking from a five-line anonymous class to a lambda to a method reference"
---

Joshua Bloch says in *Effective Java* that it's good practice to use lambdas over anonymous classes (Item 42). For a long time I didn't completely understand why, even after reading the chapter. When I finally did, I thought writing it down might help someone else.

> Anonymous classes were adequate for the classic object-oriented design patterns that need function objects, notably the Strategy pattern. The `Comparator` interface represents an abstract strategy for sorting; the anonymous class is a concrete strategy for sorting strings.

Let's look at this sample code:

```java
Collections.sort(words, new Comparator<String>() {
    public int compare(String s1, String s2) {
        return Integer.compare(s1.length(), s2.length());
    }
});
```

`Comparator` has been around since Java 1.2, but Java 8 turned it into a *functional interface*: an interface with exactly one abstract method. Java 8 added these to cut down on exactly this kind of verbosity. You can create an instance of a functional interface with a lambda expression, a method reference or a constructor reference.

## The problems with the anonymous class

- **Verbose, verbose, verbose.** Five lines of ceremony for one idea: compare by length.
- **You spell out what the compiler already knows.** With a lambda, the compiler infers the parameter types, so leaving them out just makes the code cleaner:

  ```java
  Collections.sort(words, (s1, s2) -> Integer.compare(s1.length(), s2.length()));
  ```

- **It could be more succinct still.** Using the comparator construction methods, the same line becomes:

  ```java
  words.sort(comparingInt(String::length));
  ```

So there are three tools to reach for instead of an anonymous class: method references, constructor references and plain lambdas.

## 1. Method references

Instead of providing an implementation of the method, you refer to an existing method of an object or a class.

> Method references are compact, easy-to-read lambda expressions for methods that already have a name.

```java
public class Student {
    private final int grade;

    public Student(int grade) {
        this.grade = grade;
    }

    public int getGrade() {
        return grade;
    }

    public static int compareByGrade(Student a, Student b) {
        return Integer.compare(a.getGrade(), b.getGrade());
    }
}
```

So instead of writing:

```java
Arrays.sort(students, (a, b) -> Student.compareByGrade(a, b));
```

we can write:

```java
Arrays.sort(students, Student::compareByGrade);
```

There are four kinds of method reference, depending on what the method belongs to:

![The four kinds of method reference in Java, each next to the lambda it replaces]({{ '/assets/images/lambdas/method-references.svg' | relative_url }})

1. **Static method:** `ClassName::staticMethod`, like `Student::compareByGrade` above.
2. **Instance method of a particular object:** `object::instanceMethod`, like `System.out::println`.
3. **Instance method of an arbitrary object of a type:** `ClassName::instanceMethod`, like `String::concat`. The first argument becomes the object the method is called on.
4. **Constructor:** `ClassName::new`, like `HashSet::new`.

One clear advantage: if a lambda gets too complex, you can move the complexity into a well-named method and pass a reference to it.

## 2. Constructor references

As the list above shows, a constructor can be referenced too. It's just a "special method". Here it is used in place of a lambda in a stream:

```java
List<Student> students = grades.stream()
        .map(grade -> new Student(grade))   // a lambda...
        .collect(Collectors.toList());

List<Student> sameThing = grades.stream()
        .map(Student::new)                  // ...or a constructor reference
        .collect(Collectors.toList());
```

### A short course on constructor references

The real advantage of a constructor reference is **lazy initialization**. Let's see some code. Here are two functional interfaces:

```java
@FunctionalInterface
public interface StudentWithNoGrade {
    Student get();
}

@FunctionalInterface
public interface StudentWithGrade {
    Student get(int grade);
}
```

And a class that implements neither of them:

```java
public class Student {
    private int grade;

    public Student() {
        // empty init
    }

    public Student(int grade) {
        this.grade = grade;
    }

    @Override
    public String toString() {
        return "Student{grade=" + grade + "}";
    }
}
```

Now look at when the constructors actually run:

```java
StudentWithNoGrade blank = Student::new;   // no constructor call yet
StudentWithGrade graded = Student::new;    // still no constructor call

System.out.println(blank.get());    // Student{grade=0}
System.out.println(graded.get(2));  // Student{grade=2}
```

![Timeline: assigning Student::new creates nothing; the constructor only runs when get is called]({{ '/assets/images/lambdas/lazy-constructor.svg' | relative_url }})

Three things to notice:

1. **The constructor is called lazily**, which helps when the object is heavy to build.
2. **The functional interface acts as a *factory method*** for `Student`.
3. **The same `Student::new` picks a different constructor** depending on the interface it's assigned to. `StudentWithNoGrade` matches the no-argument constructor, and `StudentWithGrade` matches the one that takes an `int`.

## 3. Plain lambdas

If a method or constructor reference doesn't fit, a plain old lambda almost always makes things clearer and more succinct than an anonymous class.

Well, not always, but mostly. Bloch lists the cases where an anonymous class is still the right tool:

- **The lambda would be long.** Lambdas have no name and no documentation. If it takes more than a few lines to read, give it a name as a method instead.
- **The interface isn't functional.** For an abstract class, or an interface with several abstract methods, you need an anonymous class.
- **You need `this` to mean the function object itself.** Inside a lambda, `this` refers to the enclosing instance.

Everywhere else: lambdas first, method references when they read better.
