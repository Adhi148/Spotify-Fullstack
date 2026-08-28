package com.spotifyBE.Backend.payload;

import java.util.List;

import com.spotifyBE.Backend.entity.Song;
import lombok.Data;

@Data
public class PlayListDto {
	private String id;
	private String playlistName;
	private String createdBy;
	private boolean playlistType;
    private List<Song> song;
}
