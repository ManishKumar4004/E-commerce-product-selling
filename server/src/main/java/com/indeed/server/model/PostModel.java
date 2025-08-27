package com.indeed.server.model;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.Date;
import java.util.List;
//@Setter
//@Getter

@Document(collection = "posts")
@Data
public class PostModel {

//    @Getter
//    @Setter
    @NotNull
    @NotEmpty
    private String profile;

//    @Getter
//    @Setter
    @NotNull
    @NotEmpty
    private  String type;

//    @Getter
//    @Setter
    @NotNull
    @NotEmpty
    private String description;

//    @Getter
//    @Setter
    @NotNull
    @NotEmpty
    private String experience;

//    @Setter
//    @Getter
    @NotNull
    @NotEmpty
    private List<String> technology;

    public List<String> getTechnology() {
        return technology;
    }

    public void setTechnology(List<String> technology) {
        this.technology = technology;
    }

//    @Setter
//    @Getter
    @NotNull
    @NotEmpty
    private String salary;

    @CreatedDate
    private Date createdAt;

}
