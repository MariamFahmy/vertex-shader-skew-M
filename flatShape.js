"use strict";

/**
 *  Displays a wireframe letter 'M' using 10 triangles. 
 */
var gl;
var points;


window.onload = function init()
{
    var canvas = document.getElementById( "gl-canvas" );

    gl = canvas.getContext('webgl2');
    if (!gl) { alert( "WebGL 2.0 isn't available" ); }

    //
    //  Initialize our data for a single triangle
    //

    // First, initialize the  three points.

     points = new Float32Array([
         -0.4, -0.1 ,
          -0.6,  -0.1 ,
          -0.4,  0.9,

          -0.6, -0.1,
          -0.6, 0.9,
          -0.4, 0.9,

          0.4, -0.1 ,
          0.6,  -0.1 ,
          0.4,  0.9,

          0.6, -0.1,
          0.6, 0.9,
          0.4, 0.9,

          -0.4, 0.8,
          -0.4, 0.9,
          -0.3, 0.9,

          0.4, 0.8,
          0.4, 0.9,
          0.3, 0.9,

          -0.4, 0.8,
          -0.3, 0.9,
          0, 0.4,

          0.4, 0.8,
          0.3, 0.9,
          0, 0.4,

          -0.3, 0.9,
          0, 0.6,
          0, 0.4,

          0.3, 0.9,
          0, 0.6,
          0, 0.4,
        ]);

    //
    //  Configure WebGL
    //
    gl.viewport( 0, 0, canvas.width, canvas.height );
    gl.clearColor( 1.0, 1.0, 1.0, 1.0 );

    //  Load shaders and initialize attribute buffers

    var program = initShaders( gl, "vertex-shader", "fragment-shader" );
    gl.useProgram( program );

    // Load the data into the GPU

    var bufferId = gl.createBuffer();
    gl.bindBuffer( gl.ARRAY_BUFFER, bufferId );
    gl.bufferData( gl.ARRAY_BUFFER, points, gl.STATIC_DRAW );

    // Associate out shader variables with our data buffer

    var aPosition = gl.getAttribLocation( program, "aPosition" );
    gl.vertexAttribPointer( aPosition, 2, gl.FLOAT, false, 0, 0 );
    gl.enableVertexAttribArray( aPosition );

    render();
};


function render() {
    gl.clear( gl.COLOR_BUFFER_BIT );

    for (let i = 0; i < points.length; i += 3) {
        gl.drawArrays( gl.LINE_LOOP, i, 3 );
    }
}
