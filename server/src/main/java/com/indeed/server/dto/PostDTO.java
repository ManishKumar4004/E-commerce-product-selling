package com.indeed.server.dto;

import lombok.Data;
import lombok.Setter;

import java.util.List;

@Data //it generate the getter,setter and constructer etc automatically.
public class PostDTO {
    private String profile;

    private  String type;

    private String description;

    private String experience;

    private List<String> technology;

    private String salary;
}
