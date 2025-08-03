const express = require('express');
const cors = require('cors');
const fileUpload = require('express-fileupload');

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());
app.use(fileUpload());
let images = [
    {
        id: '1',
        url: 'https://m.media-amazon.com/images/I/616QxOL75sL.jpg',
        name: 'Fender Jaguar'
    },
    {
        id: '2', 
        url: 'https://www.hermesmusic.com/cdn/shop/files/Fender-Classic-Vibe-50s-Stratocaster-Red-guitar-www_hermesmusic_com.jpg?v=1713998174',
        name: 'Fender Stratocaster'
    },
    {
        id: '3',
        url: 'https://m.media-amazon.com/images/I/51LZDv9oRcL.jpg',
        name: 'Fender Telecaster'
    },
    {
        id: '4',
        url: 'https://m.media-amazon.com/images/I/51LZDv9oRcL.jpg',
        name: 'Fender Telecaster'
    },
    {
        id: '5',
        url: 'https://m.media-amazon.com/images/I/51LZDv9oRcL.jpg',
        name: 'Fender Telecaster'
    },
    {
        id: '6',
        url: 'https://m.media-amazon.com/images/I/51LZDv9oRcL.jpg',
        name: 'Fender Telecaster'
    },
    {
        id: '7',
        url: 'https://images.ctfassets.net/m8onsx4mm13s/2nhEpeKisqsGLI4o8iqaby/49d310d1a7f4254ed75ac69b3b35ec32/__static.gibson.com_product-images_Epiphone_EPIEMA551_Heritage_Cherry_Sunburst_EILOHSNH1_front.jpg',
        name: 'Les Paul Epiphone'
    }
];

app.get('/api/images', (req, res) => {
    const search = req.query.search?.toLowerCase();
    const result = search
        ? images.filter(img => img.name.toLowerCase().includes(search))
        : images;
    res.json(result);
});

app.post('/api/upload', (req, res) => {
    console.log(req.files.image.name)
    const newImage = {
        id: Date.now().toString(),
        name: req.files.image.name,
        url: `data:${req.files.image.mimetype};base64,${req.files.image.data.toString('base64')}`
      };    
    // console.log(newImage)
    images.push(newImage);
    console.log(images)
    res.status(204).send()
});

app.delete('/api/images/:id', (req, res) => {
    images = images.filter(img => img.id !== req.params.id);
    res.status(204).send();
});

app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
