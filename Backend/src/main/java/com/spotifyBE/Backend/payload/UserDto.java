package com.spotifyBE.Backend.payload;

import lombok.Data;

@Data
public class UserDto
{
    private String id;
    private String name;
    private String password;
    private String gender;
    private String email;
    private String userName;
}
