package com.spotifyBE.Backend.payload;

import lombok.Data;

@Data
public class ResponseDto
{
    private String message;
    private String error;
    private int statusCode;
}
