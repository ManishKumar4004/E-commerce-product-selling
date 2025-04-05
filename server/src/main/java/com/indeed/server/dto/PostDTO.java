package com.indeed.server.dto;

import lombok.Data;
import lombok.Setter;

@Data //it generate the getter,setter and constructer etc automatically.
public class PostDTO {
    private String profile;

    private  String type;

    private String description;

    private String experience;

    private String technology[];

    private String salary;
}
