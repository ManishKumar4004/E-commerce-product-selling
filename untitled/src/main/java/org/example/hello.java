package org.example;

public class hello{
    private Computer com;
    private int age;
    public hello(){
        System.out.println("hello constructer");
    }

    public int getAge() {
        return age;
    }

    public void setAge(int age) {
        this.age = age;
    }


    public Computer getCom() {
        return com;
    }

    public void setCom(Computer com) {
        this.com = com;
    }

    public void greet(){
        System.out.println("working on awesome project");
        com.compile();
    }
}
