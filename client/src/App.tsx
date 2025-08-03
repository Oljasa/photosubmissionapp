import React, { useEffect, useState } from "react";
import "./App.css";
import { Box, Button, Card, CardActions, CardMedia, Container, Grid, IconButton, TextField, Typography } from "@mui/material";
import ClearIcon from '@mui/icons-material/Clear';
function App() {
  const [search, setSearch] = useState("");
  const [images, setImages] = useState([]);

  const fetchImages = async (search = "") => {
    const response = await fetch(
      `http://localhost:4000/api/images?search=${search}`
    );
    const data = await response.json();
    setImages(data);
  };
  useEffect(() => {
    fetchImages(search);
  }, [search]);

  const handleFileUpload = async (e: any) => {
    const file = e.target.files[0];
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }
    const formData = new FormData();
    console.log(e.target.files[0]);
    formData.append("image", e.target.files[0]);
    const response = await fetch("http://localhost:4000/api/upload", {
      method: "POST",
      body: formData,
    });

    if (response.status === 204) {
      // better UX as user can see the image in the grid immediately and not what they just searched
      setSearch("");
      fetchImages();
    }
  };

  const handleDeleteImage = async (id: string) => {
    const response = await fetch(`http://localhost:4000/api/images/${id}`, {
      method: "DELETE",
    });
    if (response.status === 204) {
      fetchImages(search);
    }
  };

  return (
    <Container>
      {/* Header */}
      <Typography variant="h4" >
        Guitar Center Gallery
      </Typography>
      {/* Main Content */}
      <Box sx={{ mb: 4 }}>
        {/* Search and Upload Section */}
        <Box sx={{ display: "flex", gap: 1, mb: 1, alignItems: "center" }}>
          <TextField
            fullWidth
            placeholder="Search images..."
            size="small"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button variant="contained" component="label">
            <Typography>UPLOAD</Typography>
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleFileUpload}
            />
          </Button>
        </Box>
        {/* Images grid */}
        <Grid container spacing={2}>
          {images.map((image: any) => (
            // <Grid  key={image.id}>
            //   <img src={image.url} alt={image.name} style={{width: '200px', height: '200px'}} />
            //   <Button variant="contained" color="error" size='small'>X</Button>
            // </Grid>
            <Grid key={image.id}>
              <Card>

                <CardMedia
                  component="img"
                  height="200"
                  image={image.url}
                />

                <CardActions sx={{ justifyContent: "space-between" }}>

                  <Typography>
                    {image.name}
                  </Typography>
                  {/* Deletion */}
                  <IconButton
                    onClick={() => handleDeleteImage(image.id)}
                  >
                    <ClearIcon />
                  </IconButton>

                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
}

export default App;
