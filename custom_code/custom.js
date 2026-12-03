/* qgis2web custom JavaScript. Loaded after the generated map scripts. */
map.getView().setMinZoom(8)
var sourceCoursEau = new ol.source.Vector({
    url: 'layers/Cours_eau_Var.geojson',
    format: new ol.format.GeoJSON({
        dataProjection: 'EPSG:4326',
        featureProjection: 'EPSG:3857'
    })
});

var coucheCoursEau = new ol.layer.Vector({
    source: sourceCoursEau,
    visible: true,
    style: new ol.style.Style({
        stroke: new ol.style.Stroke({
            color: '#3186cc',
            width: 1.5
        })
    })
});

coucheCoursEau.set('title', 'Cours d’eau');
map.addLayer(coucheCoursEau);
