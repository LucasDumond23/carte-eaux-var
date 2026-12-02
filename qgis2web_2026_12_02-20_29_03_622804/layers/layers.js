var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Stations_VarFinalstations_varfinal_1 = new ol.format.GeoJSON();
var features_Stations_VarFinalstations_varfinal_1 = format_Stations_VarFinalstations_varfinal_1.readFeatures(json_Stations_VarFinalstations_varfinal_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Stations_VarFinalstations_varfinal_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Stations_VarFinalstations_varfinal_1.addFeatures(features_Stations_VarFinalstations_varfinal_1);
var lyr_Stations_VarFinalstations_varfinal_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Stations_VarFinalstations_varfinal_1, 
                style: style_Stations_VarFinalstations_varfinal_1,
                popuplayertitle: 'Stations_VarFinal — stations_varfinal',
                interactive: true,
    title: 'Stations_VarFinal — stations_varfinal<br />\
    <img src="styles/legend/Stations_VarFinalstations_varfinal_1_0.png" /> Pas de données <br />\
    <img src="styles/legend/Stations_VarFinalstations_varfinal_1_1.png" /> Dépassement<br />\
    <img src="styles/legend/Stations_VarFinalstations_varfinal_1_2.png" /> Données dispo, pas de dépassement<br />' });
var format_ADE_40_GPKG_LAMB93_FXXED20261015departement_2 = new ol.format.GeoJSON();
var features_ADE_40_GPKG_LAMB93_FXXED20261015departement_2 = format_ADE_40_GPKG_LAMB93_FXXED20261015departement_2.readFeatures(json_ADE_40_GPKG_LAMB93_FXXED20261015departement_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ADE_40_GPKG_LAMB93_FXXED20261015departement_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADE_40_GPKG_LAMB93_FXXED20261015departement_2.addFeatures(features_ADE_40_GPKG_LAMB93_FXXED20261015departement_2);
var lyr_ADE_40_GPKG_LAMB93_FXXED20261015departement_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADE_40_GPKG_LAMB93_FXXED20261015departement_2,
maxResolution:1120.17892613514,
 minResolution:56.009212349185454,

                style: style_ADE_40_GPKG_LAMB93_FXXED20261015departement_2,
                popuplayertitle: 'ADE_4-0_GPKG_LAMB93_FXX-ED2026-10-15 — departement',
                interactive: true,
                title: '<img src="styles/legend/ADE_40_GPKG_LAMB93_FXXED20261015departement_2.png" /> ADE_4-0_GPKG_LAMB93_FXX-ED2026-10-15 — departement'
            });
var format_InstallationsClassees_France_3 = new ol.format.GeoJSON();
var features_InstallationsClassees_France_3 = format_InstallationsClassees_France_3.readFeatures(json_InstallationsClassees_France_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_InstallationsClassees_France_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InstallationsClassees_France_3.addFeatures(features_InstallationsClassees_France_3);
var lyr_InstallationsClassees_France_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InstallationsClassees_France_3, 
                style: style_InstallationsClassees_France_3,
                popuplayertitle: 'InstallationsClassees_France',
                interactive: true,
                title: '<img src="styles/legend/InstallationsClassees_France_3.png" /> InstallationsClassees_France'
            });
var format_MasqueExtdiffrence_4 = new ol.format.GeoJSON();
var features_MasqueExtdiffrence_4 = format_MasqueExtdiffrence_4.readFeatures(json_MasqueExtdiffrence_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MasqueExtdiffrence_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MasqueExtdiffrence_4.addFeatures(features_MasqueExtdiffrence_4);
var lyr_MasqueExtdiffrence_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MasqueExtdiffrence_4, 
                style: style_MasqueExtdiffrence_4,
                popuplayertitle: 'MasqueExt — diffrence',
                interactive: true,
                title: '<img src="styles/legend/MasqueExtdiffrence_4.png" /> MasqueExt — diffrence'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Stations_VarFinalstations_varfinal_1.setVisible(true);lyr_ADE_40_GPKG_LAMB93_FXXED20261015departement_2.setVisible(true);lyr_InstallationsClassees_France_3.setVisible(true);lyr_MasqueExtdiffrence_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Stations_VarFinalstations_varfinal_1,lyr_ADE_40_GPKG_LAMB93_FXXED20261015departement_2,lyr_InstallationsClassees_France_3,lyr_MasqueExtdiffrence_4];
lyr_Stations_VarFinalstations_varfinal_1.set('fieldAliases', {'fid': 'fid', 'coordonnee_x': 'coordonnee_x', 'coordonnee_y': 'coordonnee_y', 'code_station': 'code_station', 'Min_Cuivre': 'Min_Cuivre', 'Max_Cuivre': 'Max_Cuivre', 'Moyenne_Cuivre': 'Moyenne_Cuivre', 'MinPlomb': 'MinPlomb', 'MaxPlomb': 'MaxPlomb', 'MoyennePlomb': 'MoyennePlomb', 'MinArsenic': 'MinArsenic', 'MaxArsenic': 'MaxArsenic', 'MoyenneArsenic': 'MoyenneArsenic', 'MinCadmium': 'MinCadmium', 'MaxCadmium': 'MaxCadmium', 'MoyenneCadmium': 'MoyenneCadmium', 'MinChrome': 'MinChrome', 'MaxChrome': 'MaxChrome', 'MoyenneChrome': 'MoyenneChrome', 'MinNickel': 'MinNickel', 'MaxNickel': 'MaxNickel', 'MoyenneNickel': 'MoyenneNickel', 'Dispo': 'Dispo', });
lyr_ADE_40_GPKG_LAMB93_FXXED20261015departement_2.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'nom_officiel': 'nom_officiel', 'nom_officiel_en_majuscules': 'nom_officiel_en_majuscules', 'code_insee': 'code_insee', 'code_insee_de_la_region': 'code_insee_de_la_region', 'code_siren': 'code_siren', });
lyr_InstallationsClassees_France_3.set('fieldAliases', {'code_aiot': 'code_aiot', 'x': 'x', 'y': 'y', 'code_epsg': 'code_epsg', 'nom_ets': 'nom_ets', 'num_dep': 'num_dep', 'adresse': 'adresse', 'cd_insee': 'cd_insee', 'cd_postal': 'cd_postal', 'commune': 'commune', 'code_naf': 'code_naf', 'lib_naf': 'lib_naf', 'num_siret': 'num_siret', 'cd_regime': 'cd_regime', 'lib_regime': 'lib_regime', 'seveso': 'seveso', 'lib_seveso': 'lib_seveso', 'bovins': 'bovins', 'porcs': 'porcs', 'volailles': 'volailles', 'carriere': 'carriere', 'eolienne': 'eolienne', 'industrie': 'industrie', 'ied': 'ied', 'priorite_n': 'priorite_n', 'rubriques_': 'rubriques_', 'rubrique_1': 'rubrique_1', 'rubrique_2': 'rubrique_2', 'date_modif': 'date_modif', 'derniere_i': 'derniere_i', 'url_fiche': 'url_fiche', });
lyr_MasqueExtdiffrence_4.set('fieldAliases', {'fid': 'fid', 'id': 'id', });
lyr_Stations_VarFinalstations_varfinal_1.set('fieldImages', {'fid': 'TextEdit', 'coordonnee_x': 'TextEdit', 'coordonnee_y': 'TextEdit', 'code_station': 'TextEdit', 'Min_Cuivre': 'TextEdit', 'Max_Cuivre': 'TextEdit', 'Moyenne_Cuivre': 'TextEdit', 'MinPlomb': 'TextEdit', 'MaxPlomb': 'TextEdit', 'MoyennePlomb': 'TextEdit', 'MinArsenic': 'TextEdit', 'MaxArsenic': 'TextEdit', 'MoyenneArsenic': 'TextEdit', 'MinCadmium': 'TextEdit', 'MaxCadmium': 'TextEdit', 'MoyenneCadmium': 'TextEdit', 'MinChrome': 'TextEdit', 'MaxChrome': 'TextEdit', 'MoyenneChrome': 'TextEdit', 'MinNickel': 'TextEdit', 'MaxNickel': 'TextEdit', 'MoyenneNickel': 'TextEdit', 'Dispo': 'TextEdit', });
lyr_ADE_40_GPKG_LAMB93_FXXED20261015departement_2.set('fieldImages', {'fid': 'TextEdit', 'cleabs': 'TextEdit', 'nom_officiel': 'TextEdit', 'nom_officiel_en_majuscules': 'TextEdit', 'code_insee': 'TextEdit', 'code_insee_de_la_region': 'TextEdit', 'code_siren': 'TextEdit', });
lyr_InstallationsClassees_France_3.set('fieldImages', {'code_aiot': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', 'code_epsg': 'TextEdit', 'nom_ets': 'TextEdit', 'num_dep': 'TextEdit', 'adresse': 'TextEdit', 'cd_insee': 'TextEdit', 'cd_postal': 'TextEdit', 'commune': 'TextEdit', 'code_naf': 'TextEdit', 'lib_naf': 'TextEdit', 'num_siret': 'TextEdit', 'cd_regime': 'TextEdit', 'lib_regime': 'TextEdit', 'seveso': 'TextEdit', 'lib_seveso': 'TextEdit', 'bovins': 'TextEdit', 'porcs': 'TextEdit', 'volailles': 'TextEdit', 'carriere': 'TextEdit', 'eolienne': 'TextEdit', 'industrie': 'TextEdit', 'ied': 'TextEdit', 'priorite_n': 'TextEdit', 'rubriques_': 'TextEdit', 'rubrique_1': 'TextEdit', 'rubrique_2': 'TextEdit', 'date_modif': 'DateTime', 'derniere_i': 'DateTime', 'url_fiche': 'TextEdit', });
lyr_MasqueExtdiffrence_4.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', });
lyr_Stations_VarFinalstations_varfinal_1.set('fieldLabels', {'fid': 'hidden field', 'coordonnee_x': 'hidden field', 'coordonnee_y': 'hidden field', 'code_station': 'header label - always visible', 'Min_Cuivre': 'hidden field', 'Max_Cuivre': 'hidden field', 'Moyenne_Cuivre': 'hidden field', 'MinPlomb': 'hidden field', 'MaxPlomb': 'hidden field', 'MoyennePlomb': 'hidden field', 'MinArsenic': 'hidden field', 'MaxArsenic': 'hidden field', 'MoyenneArsenic': 'hidden field', 'MinCadmium': 'hidden field', 'MaxCadmium': 'hidden field', 'MoyenneCadmium': 'hidden field', 'MinChrome': 'hidden field', 'MaxChrome': 'hidden field', 'MoyenneChrome': 'hidden field', 'MinNickel': 'hidden field', 'MaxNickel': 'hidden field', 'MoyenneNickel': 'hidden field', 'Dispo': 'hidden field', });
lyr_ADE_40_GPKG_LAMB93_FXXED20261015departement_2.set('fieldLabels', {'fid': 'no label', 'cleabs': 'no label', 'nom_officiel': 'no label', 'nom_officiel_en_majuscules': 'no label', 'code_insee': 'no label', 'code_insee_de_la_region': 'no label', 'code_siren': 'no label', });
lyr_InstallationsClassees_France_3.set('fieldLabels', {'code_aiot': 'no label', 'x': 'no label', 'y': 'no label', 'code_epsg': 'no label', 'nom_ets': 'no label', 'num_dep': 'no label', 'adresse': 'no label', 'cd_insee': 'no label', 'cd_postal': 'no label', 'commune': 'no label', 'code_naf': 'no label', 'lib_naf': 'no label', 'num_siret': 'no label', 'cd_regime': 'no label', 'lib_regime': 'no label', 'seveso': 'no label', 'lib_seveso': 'no label', 'bovins': 'no label', 'porcs': 'no label', 'volailles': 'no label', 'carriere': 'no label', 'eolienne': 'no label', 'industrie': 'no label', 'ied': 'no label', 'priorite_n': 'no label', 'rubriques_': 'no label', 'rubrique_1': 'no label', 'rubrique_2': 'no label', 'date_modif': 'no label', 'derniere_i': 'no label', 'url_fiche': 'no label', });
lyr_MasqueExtdiffrence_4.set('fieldLabels', {'fid': 'no label', 'id': 'no label', });
lyr_MasqueExtdiffrence_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});