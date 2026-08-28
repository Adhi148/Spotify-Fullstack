package com.spotifyBE.Backend.entity;

import java.util.List;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.*;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.Table;
import lombok.Data;

@Data
@Entity
@Table(name = "playlist_master")
public class Playlist 
{
	@Id
	@GeneratedValue(strategy = GenerationType.UUID)
	private String id;
	private String playlistName;
	private String createdBy;
	private boolean playlistType;
	
    @ManyToMany
    @JoinTable(
        name = "playlist_song_mapping",
        joinColumns = @JoinColumn(name = "playlist_id"),
        inverseJoinColumns = @JoinColumn(name = "song_id")
    )
    private List<Song> song;
}
