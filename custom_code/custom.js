/* qgis2web custom JavaScript. Loaded after the generated map scripts. */
map.getView().setMinZoom(8)
var Riviere2 = new ol.source.Vector({
    url: 'layers/riviere2.geojson',
    format: new ol.format.GeoJSON({
        dataProjection: 'EPSG:4326',
        featureProjection: 'EPSG:3857'
    })
});

var riviere = new ol.layer.Vector({
    source: riviere2,
    visible: true,
    style: new ol.style.Style({
        stroke: new ol.style.Stroke({
            color: '#3186cc',
            width: 1.5
        })
    })
});

riviere2.set('title', 'Cours d’eau');
map.addLayer(coucheCoursEau);
