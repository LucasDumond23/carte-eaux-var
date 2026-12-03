 var value = Number(raw);

            if (!Number.isFinite(value)) {
                return;
            }

            hasValues = true;

            var color = value > metal.threshold ? '#d9534f' : '#279b68';
            var width = Math.min(100, value / metal.threshold * 100);

            html += '<div style="margin:10px 0">';
            html += '<div style="display:flex;justify-content:space-between">';
            html += '<strong>' + metal.name + '</strong>';
            html += '<span>' + value.toFixed(3) + ' µg/L</span>';
            html += '</div>';
            html += '<div style="background:#e5e5e5;height:9px;border-radius:6px;overflow:hidden">';
            html += '<div style="background:' + color + ';height:9px;width:' + width + '%"></div>';
            html += '</div>';
            html += '<small>Seuil indicatif : ' + metal.threshold + ' µg/L</small>';
            html += '</div>';
        });

        if (!hasValues) {
            html += '<p>Aucune donnée disponible.</p>';
        }

        html += '</div>';
    });

    html += '</div>';
    return html;
}

function showStationTab(button, type) {
    var popup = button.closest('.station-popup');

    popup.querySelectorAll('.station-tab-content').forEach(function(tab) {
        tab.style.display = tab.getAttribute('data-tab') === type ? 'block' : 'none';
    });
}


function onSingleClickFeatures(evt) {
    if (doHover || sketch) {
        return;
    }

    if (!featuresPopupActive) {
        featuresPopupActive = true;
    }

    var pixel = map.getEventPixel(evt.originalEvent);
    var coord = evt.coordinate;
    var currentFeature;
    var currentFeatureKeys;
    var clusteredFeatures;
    var popupText = '<ul>';

    map.forEachFeatureAtPixel(pixel, function(feature, layer) {

        if (layer && feature instanceof ol.Feature &&
            (layer.get("interactive") || layer.get("interactive") === undefined)) {

            var doPopup = false;

            for (var k in layer.get('fieldImages')) {
                if (layer.get('fieldImages')[k] !== "Hidden") {
                    doPopup = true;
                }
            }

            currentFeature = feature;
            clusteredFeatures = feature.get("features");

            if (typeof clusteredFeatures !== "undefined") {

                if (doPopup) {
                    for (var n = 0; n < clusteredFeatures.length; n++) {

                        currentFeature = clusteredFeatures[n];
                        currentFeatureKeys = currentFeature.getKeys();

                        if (layer.get('popuplayertitle') === 'Stations_VarFinal — stations_varfinal') {

                            popupText += '<li>';
                            popupText += createStationPopup(currentFeature);
                            popupText += '</li>';

                        } else {

                            popupText += '<li><table>';
                            popupText += '<a><b>' + layer.get('popuplayertitle') + '</b></a>';
                            popupText += createPopupField(currentFeature, currentFeatureKeys, layer);
                            popupText += '</table></li>';

                        }
                    }
                }

            } else {

                currentFeatureKeys = currentFeature.getKeys();

                if (doPopup) {

                    if (layer.get('popuplayertitle') === 'Stations_VarFinal — stations_varfinal') {

                        popupText += '<li>';
                        popupText += createStationPopup(currentFeature);
                        popupText += '</li>';

                    } else {

                        popupText += '<li><table>';
                        popupText += '<a><b>' + layer.get('popuplayertitle') + '</b></a>';
                        popupText += createPopupField(currentFeature, currentFeatureKeys, layer);
                        popupText += '</table>';

                    }
                }
            }
        }
    });

    if (popupText === '<ul>') {
        popupText = '';
    } else {
        popupText += '</ul>';
    }

    popupContent = popupText;
    popupCoord = coord;
    updatePopup();
}


function onSingleClickWMS(evt) {
    if (doHover || sketch) {
        return;
    }
    if (!featuresPopupActive) {
        popupContent = '';
    }
    var coord = evt.coordinate;
    var viewProjection = map.getView().getProjection();
    var viewResolution = map.getView().getResolution();

    for (var i = 0; i < wms_layers.length; i++) {
        if (wms_layers[i][1] && wms_layers[i][0].getVisible()) {
            var url = wms_layers[i][0].getSource().getFeatureInfoUrl(
                evt.coordinate, viewResolution, viewProjection, {
                    'INFO_FORMAT': 'text/html',
                });
            if (url) {
                const wmsTitle = wms_layers[i][0].get('popuplayertitle');
                var ldsRoller = '<div class="roller-switcher" style="height: 25px; width: 25px;"></div>';

                popupCoord = coord;
                popupContent += ldsRoller;
                updatePopup();

                var timeoutPromise = new Promise((resolve, reject) => {
                    setTimeout(() => {
                        reject(new Error('Timeout exceeded'));
                    }, 5000); // (5 second)
                });

                // Function to try fetch with different option
                function tryFetch(urls) {
                    if (urls.length === 0) {
                        return Promise.reject(new Error('All fetch attempts failed'));
                    }
                    return fetch(urls[0])
                        .then((response) => {
                            if (response.ok) {
                                return response.text();
                            } else {
                                throw new Error('Fetch failed');
                            }
                        })
                        .catch(() => tryFetch(urls.slice(1))); // Try next URL
                }

                // List of URLs to try
                // The first URL is the original, the second is the encoded version, and the third is the proxy
                const urlsToTry = [
                    url,
                    encodeURIComponent(url),
                    'https://api.allorigins.win/raw?url=' + encodeURIComponent(url)
                ];

                Promise.race([tryFetch(urlsToTry), timeoutPromise])
                    .then((html) => {
                        if (html.indexOf('<table') !== -1) {
                            popupContent += '<a><b>' + wmsTitle + '</b></a>';
                            popupContent += html + '<p></p>';
                            updatePopup();
                        }
                    })
                    .finally(() => {
                        setTimeout(() => {
                            var loaderIcon = document.querySelector('.roller-switcher');
                            if (loaderIcon) loaderIcon.remove();
                        }, 500); // (0.5 second)
                    });
            }
        }
    }
}

map.on('singleclick', onSingleClickFeatures);
map.on('singleclick', onSingleClickWMS);

//get container
var topLeftContainerDiv = document.getElementById('top-left-container')
var bottomLeftContainerDiv = document.getElementById('bottom-left-container')
var topRightContainerDiv = document.getElementById('top-right-container')
var bottomRightContainerDiv = document.getElementById('bottom-right-container')

//title

//abstract


//geolocate



//measurement





//geocoder


//layer search


//scalebar


//layerswitcher

var layerSwitcher = new ol.control.LayerSwitcher({
    activationMode: 'click',
	startActive: true,
	tipLabel: "Layers",
    target: 'top-right-container',
	collapseLabel: '»',
	collapseTipLabel: 'Close'
    });
map.addControl(layerSwitcher);
if (hasTouchScreen || isSmallScreen) {
	document.addEventListener('DOMContentLoaded', function() {
		setTimeout(function() {
			layerSwitcher.hidePanel();
		}, 500);
	});	
}






//attribution
var bottomAttribution = new ol.control.Attribution({
  collapsible: false,
  collapsed: false,
  className: 'bottom-attribution'
});
map.addControl(bottomAttribution);

map.once('rendercomplete', function() {
  var bottomAttributionUl = bottomAttribution.element.querySelector('ul');
  if (bottomAttributionUl) {
    var layerAttrs = Array.from(bottomAttributionUl.querySelectorAll('li'))
      .map(function(li) { return li.innerHTML.trim(); }).filter(Boolean);
    var attribHtml = `
    <a href="https://github.com/qgis2web/qgis2web">qgis2web</a> &middot;
    <a href="https://openlayers.org/">OpenLayers</a> &middot;
    <a href="https://qgis.org/">QGIS</a>`;
    if (layerAttrs.length > 0) { attribHtml += ' &nbsp;|&nbsp; ' + layerAttrs.join(', '); }
    bottomAttributionUl.innerHTML = '<li>' + attribHtml + '</li>';
  }
});


// Disable "popup on hover" or "highlight on hover" if ol-control mouseover
var preDoHover = doHover;
var preDoHighlight = doHighlight;
var isPopupAllActive = false;
document.addEventListener('DOMContentLoaded', function() {
	if (doHover || doHighlight) {
		var controlElements = document.getElementsByClassName('ol-control');
		for (var i = 0; i < controlElements.length; i++) {
			controlElements[i].addEventListener('mouseover', function() { 
				doHover = false;
				doHighlight = false;
			});
			controlElements[i].addEventListener('mouseout', function() {
				doHover = preDoHover;
				if (isPopupAllActive) { return }
				doHighlight = preDoHighlight;
			});
		}
	}
});


//move controls inside containers, in order
    //zoom
    var zoomControl = document.getElementsByClassName('ol-zoom')[0];
    if (zoomControl) {
        topLeftContainerDiv.appendChild(zoomControl);
    }
    //geolocate
    if (typeof geolocateControl !== 'undefined') {
        topLeftContainerDiv.appendChild(geolocateControl);
    }
    //measure
    if (typeof measureControl !== 'undefined') {
        topLeftContainerDiv.appendChild(measureControl);
    }
    //geocoder
    var searchbar = document.getElementsByClassName('photon-geocoder-autocomplete ol-unselectable ol-control')[0];
    if (searchbar) {
        topLeftContainerDiv.appendChild(searchbar);
    }
    //search layer
    var searchLayerControl = document.getElementsByClassName('search-layer')[0];
    if (searchLayerControl) {
        topLeftContainerDiv.appendChild(searchLayerControl);
    }
    //scale line
    var scaleLineControl = document.getElementsByClassName('ol-scale-line')[0];
    if (scaleLineControl) {
        scaleLineControl.className += ' ol-control';
        bottomLeftContainerDiv.appendChild(scaleLineControl);
    }
    //attribution
    var attributionControl = document.getElementsByClassName('bottom-attribution')[0];
    if (attributionControl) {
        bottomRightContainerDiv.appendChild(attributionControl);
    }
