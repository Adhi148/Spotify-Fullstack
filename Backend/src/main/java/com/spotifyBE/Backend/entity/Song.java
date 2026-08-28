package com.spotifyBE.Backend.entity;

import java.time.LocalDate;

import org.hibernate.annotations.GeneratorType;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name = "song_master")
@Data
public class Song 
{
	@Id
	@GeneratedValue(strategy = GenerationType.UUID)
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
    private LocalDate releaseDate;
}
