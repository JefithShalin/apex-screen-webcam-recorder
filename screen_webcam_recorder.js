let mediaRecorder;
let recordedChunks = [];
let stream;

async function startRecording() {

    try {

        const screenStream = await navigator.mediaDevices.getDisplayMedia({
            video: true,
            audio: true
        });

        const webcamStream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: true
        });

        const combinedStream = new MediaStream([
            ...screenStream.getVideoTracks(),
            ...webcamStream.getAudioTracks()
        ]);

        stream = combinedStream;

        mediaRecorder = new MediaRecorder(stream, {
            mimeType: 'video/webm'
        });

        recordedChunks = [];

        mediaRecorder.ondataavailable = function(event) {
            if (event.data.size > 0) {
                recordedChunks.push(event.data);
            }
        };

        mediaRecorder.onstop = function() {

            const blob = new Blob(recordedChunks, {
                type: 'video/webm'
            });

            const url = URL.createObjectURL(blob);

            const a = document.createElement('a');
            a.href = url;
            a.download = 'oracle_apex_recording.webm';
            a.click();

            URL.revokeObjectURL(url);
        };

        mediaRecorder.start();

        console.log('Recording Started');

    } catch (error) {

        console.error('Recording Error:', error);

    }
}

function stopRecording() {

    if (mediaRecorder &&
        mediaRecorder.state !== 'inactive') {

        mediaRecorder.stop();

        stream.getTracks().forEach(track => track.stop());

        console.log('Recording Stopped');
    }
}
