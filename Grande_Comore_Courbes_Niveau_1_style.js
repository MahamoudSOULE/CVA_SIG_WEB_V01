var size = 0;
var placement = 'point';

var style_Grande_Comore_Courbes_Niveau_1 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("ELEVATION");
    var labelFont = "10px, sans-serif";
    var labelFill = "#000000";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = 0;
    var placement = 'line';
    if ("" !== null) {
        labelText = String("");
    }
    if (value >= 0.000000 && value <= 9.176471) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,0,255,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 9.176471 && value <= 18.352941) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,2,252,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 18.352941 && value <= 27.529412) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,4,248,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 27.529412 && value <= 36.705882) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,6,244,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 36.705882 && value <= 45.882353) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,8,240,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 45.882353 && value <= 55.058824) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,10,236,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 55.058824 && value <= 64.235294) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,12,232,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 64.235294 && value <= 73.411765) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,14,228,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 73.411765 && value <= 82.588235) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,16,224,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 82.588235 && value <= 91.764706) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,18,220,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 91.764706 && value <= 100.941176) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,20,216,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 100.941176 && value <= 110.117647) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,22,212,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 110.117647 && value <= 119.294118) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,24,208,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 119.294118 && value <= 128.470588) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,27,204,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 128.470588 && value <= 137.647059) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,29,200,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 137.647059 && value <= 146.823529) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,31,196,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 146.823529 && value <= 156.000000) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,33,192,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 156.000000 && value <= 165.176471) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,35,188,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 165.176471 && value <= 174.352941) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,37,184,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 174.352941 && value <= 183.529412) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,39,180,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 183.529412 && value <= 192.705882) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,41,176,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 192.705882 && value <= 201.882353) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,43,172,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 201.882353 && value <= 211.058824) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,45,168,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 211.058824 && value <= 220.235294) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,47,164,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 220.235294 && value <= 229.411765) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,49,160,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 229.411765 && value <= 238.588235) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,52,156,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 238.588235 && value <= 247.764706) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,54,152,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 247.764706 && value <= 256.941176) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,56,148,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 256.941176 && value <= 266.117647) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,58,144,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 266.117647 && value <= 275.294118) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,60,140,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 275.294118 && value <= 284.470588) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,62,136,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 284.470588 && value <= 293.647059) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,64,132,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 293.647059 && value <= 302.823529) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,66,128,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 302.823529 && value <= 312.000000) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,68,124,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 312.000000 && value <= 321.176471) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,70,120,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 321.176471 && value <= 330.352941) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,72,116,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 330.352941 && value <= 339.529412) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,74,112,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 339.529412 && value <= 348.705882) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,77,108,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 348.705882 && value <= 357.882353) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,79,104,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 357.882353 && value <= 367.058824) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,81,100,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 367.058824 && value <= 376.235294) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,83,96,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 376.235294 && value <= 385.411765) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,85,92,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 385.411765 && value <= 394.588235) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,87,88,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 394.588235 && value <= 403.764706) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,89,84,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 403.764706 && value <= 412.941176) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,91,80,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 412.941176 && value <= 422.117647) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,93,76,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 422.117647 && value <= 431.294118) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,95,72,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 431.294118 && value <= 440.470588) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,97,68,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 440.470588 && value <= 449.647059) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,99,64,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 449.647059 && value <= 458.823529) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,102,60,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 458.823529 && value <= 468.000000) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,104,56,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 468.000000 && value <= 477.176471) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,106,52,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 477.176471 && value <= 486.352941) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,108,48,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 486.352941 && value <= 495.529412) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,110,44,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 495.529412 && value <= 504.705882) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,112,40,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 504.705882 && value <= 513.882353) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,114,36,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 513.882353 && value <= 523.058824) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,116,32,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 523.058824 && value <= 532.235294) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,118,28,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 532.235294 && value <= 541.411765) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,120,24,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 541.411765 && value <= 550.588235) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,122,20,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 550.588235 && value <= 559.764706) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,124,16,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 559.764706 && value <= 568.941176) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,127,12,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 568.941176 && value <= 578.117647) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,129,8,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 578.117647 && value <= 587.294118) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,131,4,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 587.294118 && value <= 596.470588) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,133,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 596.470588 && value <= 605.647059) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(3,135,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 605.647059 && value <= 614.823529) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(7,137,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 614.823529 && value <= 624.000000) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(11,139,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 624.000000 && value <= 633.176471) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(15,141,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 633.176471 && value <= 642.352941) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(19,143,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 642.352941 && value <= 651.529412) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(23,144,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 651.529412 && value <= 660.705882) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(28,146,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 660.705882 && value <= 669.882353) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(32,148,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 669.882353 && value <= 679.058824) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(36,150,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 679.058824 && value <= 688.235294) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(40,152,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 688.235294 && value <= 697.411765) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(44,154,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 697.411765 && value <= 706.588235) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(48,156,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 706.588235 && value <= 715.764706) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(52,158,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 715.764706 && value <= 724.941176) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(56,160,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 724.941176 && value <= 734.117647) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(60,162,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 734.117647 && value <= 743.294118) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(64,164,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 743.294118 && value <= 752.470588) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(68,166,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 752.470588 && value <= 761.647059) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(72,168,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 761.647059 && value <= 770.823529) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(76,170,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 770.823529 && value <= 780.000000) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(80,172,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 780.000000 && value <= 789.176471) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(85,174,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 789.176471 && value <= 798.352941) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(89,176,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 798.352941 && value <= 807.529412) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(93,178,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 807.529412 && value <= 816.705882) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(97,180,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 816.705882 && value <= 825.882353) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(101,181,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 825.882353 && value <= 835.058824) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(105,183,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 835.058824 && value <= 844.235294) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(109,185,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 844.235294 && value <= 853.411765) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(113,187,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 853.411765 && value <= 862.588235) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(117,189,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 862.588235 && value <= 871.764706) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(121,191,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 871.764706 && value <= 880.941176) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(125,193,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 880.941176 && value <= 890.117647) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(129,195,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 890.117647 && value <= 899.294118) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(133,197,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 899.294118 && value <= 908.470588) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(137,199,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 908.470588 && value <= 917.647059) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(142,201,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 917.647059 && value <= 926.823529) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(146,203,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 926.823529 && value <= 936.000000) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(150,205,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 936.000000 && value <= 945.176471) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(154,207,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 945.176471 && value <= 954.352941) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(158,209,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 954.352941 && value <= 963.529412) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(162,211,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 963.529412 && value <= 972.705882) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(166,213,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 972.705882 && value <= 981.882353) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(170,215,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 981.882353 && value <= 991.058824) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(174,217,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 991.058824 && value <= 1000.235294) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(178,218,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1000.235294 && value <= 1009.411765) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(182,220,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1009.411765 && value <= 1018.588235) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(186,222,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1018.588235 && value <= 1027.764706) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(190,224,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1027.764706 && value <= 1036.941176) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(194,226,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1036.941176 && value <= 1046.117647) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(199,228,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1046.117647 && value <= 1055.294118) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(203,230,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1055.294118 && value <= 1064.470588) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(207,232,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1064.470588 && value <= 1073.647059) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(211,234,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1073.647059 && value <= 1082.823529) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(215,236,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1082.823529 && value <= 1092.000000) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(219,238,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1092.000000 && value <= 1101.176471) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(223,240,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1101.176471 && value <= 1110.352941) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(227,242,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1110.352941 && value <= 1119.529412) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(231,244,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1119.529412 && value <= 1128.705882) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(235,246,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1128.705882 && value <= 1137.882353) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(239,248,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1137.882353 && value <= 1147.058824) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(243,250,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1147.058824 && value <= 1156.235294) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(247,252,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1156.235294 && value <= 1165.411765) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(251,254,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1165.411765 && value <= 1174.588235) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(255,255,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1174.588235 && value <= 1183.764706) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(254,253,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1183.764706 && value <= 1192.941176) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(252,250,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1192.941176 && value <= 1202.117647) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(250,247,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1202.117647 && value <= 1211.294118) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(248,244,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1211.294118 && value <= 1220.470588) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(246,241,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1220.470588 && value <= 1229.647059) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(244,238,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1229.647059 && value <= 1238.823529) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(242,235,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1238.823529 && value <= 1248.000000) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(240,232,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1248.000000 && value <= 1257.176471) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(238,229,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1257.176471 && value <= 1266.352941) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(236,226,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1266.352941 && value <= 1275.529412) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(234,223,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1275.529412 && value <= 1284.705882) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(232,220,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1284.705882 && value <= 1293.882353) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(230,217,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1293.882353 && value <= 1303.058824) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(228,214,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1303.058824 && value <= 1312.235294) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(227,211,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1312.235294 && value <= 1321.411765) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(225,208,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1321.411765 && value <= 1330.588235) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(223,205,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1330.588235 && value <= 1339.764706) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(221,202,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1339.764706 && value <= 1348.941176) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(219,199,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1348.941176 && value <= 1358.117647) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(217,196,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1358.117647 && value <= 1367.294118) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(215,193,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1367.294118 && value <= 1376.470588) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(213,190,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1376.470588 && value <= 1385.647059) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(211,187,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1385.647059 && value <= 1394.823529) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(209,184,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1394.823529 && value <= 1404.000000) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(207,181,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1404.000000 && value <= 1413.176471) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(205,178,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1413.176471 && value <= 1422.352941) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(203,175,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1422.352941 && value <= 1431.529412) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(201,172,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1431.529412 && value <= 1440.705882) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(200,169,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1440.705882 && value <= 1449.882353) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(198,166,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1449.882353 && value <= 1459.058824) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(196,163,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1459.058824 && value <= 1468.235294) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(194,160,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1468.235294 && value <= 1477.411765) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(192,157,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1477.411765 && value <= 1486.588235) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(190,154,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1486.588235 && value <= 1495.764706) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(188,151,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1495.764706 && value <= 1504.941176) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(186,148,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1504.941176 && value <= 1514.117647) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(184,145,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1514.117647 && value <= 1523.294118) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(182,142,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1523.294118 && value <= 1532.470588) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(180,139,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1532.470588 && value <= 1541.647059) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(178,136,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1541.647059 && value <= 1550.823529) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(176,133,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1550.823529 && value <= 1560.000000) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(174,130,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1560.000000 && value <= 1569.176471) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(173,127,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1569.176471 && value <= 1578.352941) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(171,124,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1578.352941 && value <= 1587.529412) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(169,121,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1587.529412 && value <= 1596.705882) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(167,118,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1596.705882 && value <= 1605.882353) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(165,115,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1605.882353 && value <= 1615.058824) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(163,112,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1615.058824 && value <= 1624.235294) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(161,109,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1624.235294 && value <= 1633.411765) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(159,106,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1633.411765 && value <= 1642.588235) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(157,103,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1642.588235 && value <= 1651.764706) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(155,100,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1651.764706 && value <= 1660.941176) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(153,97,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1660.941176 && value <= 1670.117647) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(151,94,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1670.117647 && value <= 1679.294118) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(149,91,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1679.294118 && value <= 1688.470588) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(147,88,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1688.470588 && value <= 1697.647059) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(146,85,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1697.647059 && value <= 1706.823529) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(144,82,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1706.823529 && value <= 1716.000000) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(142,79,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1716.000000 && value <= 1725.176471) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(140,76,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1725.176471 && value <= 1734.352941) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(138,73,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1734.352941 && value <= 1743.529412) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(136,70,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1743.529412 && value <= 1752.705882) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(134,67,0,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1752.705882 && value <= 1761.882353) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(134,67,2,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1761.882353 && value <= 1771.058824) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(136,70,6,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1771.058824 && value <= 1780.235294) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(138,73,10,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1780.235294 && value <= 1789.411765) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(140,76,14,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1789.411765 && value <= 1798.588235) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(142,79,18,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1798.588235 && value <= 1807.764706) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(144,82,22,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1807.764706 && value <= 1816.941176) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(146,85,26,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1816.941176 && value <= 1826.117647) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(147,88,30,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1826.117647 && value <= 1835.294118) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(149,91,34,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1835.294118 && value <= 1844.470588) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(151,94,38,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1844.470588 && value <= 1853.647059) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(153,97,42,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1853.647059 && value <= 1862.823529) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(155,100,46,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1862.823529 && value <= 1872.000000) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(157,103,50,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1872.000000 && value <= 1881.176471) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(159,106,54,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1881.176471 && value <= 1890.352941) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(161,109,58,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1890.352941 && value <= 1899.529412) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(163,112,62,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1899.529412 && value <= 1908.705882) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(165,115,66,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1908.705882 && value <= 1917.882353) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(167,118,70,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1917.882353 && value <= 1927.058824) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(169,121,74,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1927.058824 && value <= 1936.235294) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(171,124,78,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1936.235294 && value <= 1945.411765) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(173,127,82,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1945.411765 && value <= 1954.588235) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(174,130,86,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1954.588235 && value <= 1963.764706) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(176,133,90,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1963.764706 && value <= 1972.941176) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(178,136,94,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1972.941176 && value <= 1982.117647) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(180,139,98,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1982.117647 && value <= 1991.294118) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(182,142,102,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 1991.294118 && value <= 2000.470588) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(184,145,106,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2000.470588 && value <= 2009.647059) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(186,148,110,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2009.647059 && value <= 2018.823529) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(188,151,114,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2018.823529 && value <= 2028.000000) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(190,154,118,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2028.000000 && value <= 2037.176471) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(192,157,122,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2037.176471 && value <= 2046.352941) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(194,160,126,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2046.352941 && value <= 2055.529412) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(196,163,131,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2055.529412 && value <= 2064.705882) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(198,166,135,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2064.705882 && value <= 2073.882353) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(200,169,139,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2073.882353 && value <= 2083.058824) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(201,172,143,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2083.058824 && value <= 2092.235294) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(203,175,147,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2092.235294 && value <= 2101.411765) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(205,178,151,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2101.411765 && value <= 2110.588235) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(207,181,155,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2110.588235 && value <= 2119.764706) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(209,184,159,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2119.764706 && value <= 2128.941176) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(211,187,163,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2128.941176 && value <= 2138.117647) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(213,190,167,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2138.117647 && value <= 2147.294118) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(215,193,171,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2147.294118 && value <= 2156.470588) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(217,196,175,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2156.470588 && value <= 2165.647059) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(219,199,179,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2165.647059 && value <= 2174.823529) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(221,202,183,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2174.823529 && value <= 2184.000000) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(223,205,187,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2184.000000 && value <= 2193.176471) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(225,208,191,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2193.176471 && value <= 2202.352941) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(227,211,195,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2202.352941 && value <= 2211.529412) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(228,214,199,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2211.529412 && value <= 2220.705882) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(230,217,203,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2220.705882 && value <= 2229.882353) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(232,220,207,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2229.882353 && value <= 2239.058824) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(234,223,211,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2239.058824 && value <= 2248.235294) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(236,226,215,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2248.235294 && value <= 2257.411765) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(238,229,219,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2257.411765 && value <= 2266.588235) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(240,232,223,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2266.588235 && value <= 2275.764706) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(242,235,227,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2275.764706 && value <= 2284.941176) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(244,238,231,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2284.941176 && value <= 2294.117647) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(246,241,235,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2294.117647 && value <= 2303.294118) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(248,244,239,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2303.294118 && value <= 2312.470588) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(250,247,243,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2312.470588 && value <= 2321.647059) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(252,250,247,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2321.647059 && value <= 2330.823529) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(254,253,251,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 2330.823529 && value <= 2340.000000) {
            style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(255,255,255,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    };

    return style;
};
