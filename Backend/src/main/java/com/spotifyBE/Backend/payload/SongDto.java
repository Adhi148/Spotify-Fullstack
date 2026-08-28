package com.spotifyBE.Backend.payload;

import lombok.Data;

@Data
public class SongDto 
{
	private String id;
	private String title;
	private String url;
	private String lang;
	private String imageUrl;
	private String videoUrl;
	private int duration;
	private String directorName;
    private String sourceName;
    private String type;
    private String releaseDate;
}
