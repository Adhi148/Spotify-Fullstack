package com.spotifyBE.Backend.payload;

import lombok.Data;

@Data
public class UserDetailsDto {
    private String id;
    private String name;
    private String gender;
    private String email;
    private String userName;
}
