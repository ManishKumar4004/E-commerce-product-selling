package org.example;


import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

public class App
{
    public static void main( String[] args )
    {

//        System.out.println( "Hello World!" );
        ApplicationContext context = new ClassPathXmlApplicationContext("spring.xml");
        hello obj = context.getBean(hello.class);

//        obj.setAge(18);
//        System.out.println(obj.getAge());
//        Laptop obj1 = (Laptop)context.getBean("Laptop");
//        obj.compile();
        obj.greet();

    }
}
