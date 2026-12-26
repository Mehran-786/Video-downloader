import yt_dlp

url = "https://www.youtube.com/shorts/zhU7jeFawsQ"
clients = [
    ['android'],
    ['android_vr'],
    ['android_creator'],
    ['ios'],
    ['mweb'],
    ['web'],
    ['web_safari'],
    ['tv'],
    ['tv_embedded'],
    ['android', 'ios'],
    ['web', 'android'],
]

for c in clients:
    opts = {
        'quiet': True,
        'extractor_args': {
            'youtube': {
                'player_client': c
            }
        }
    }
    try:
        with yt_dlp.YoutubeDL(opts) as ydl:
            info = ydl.extract_info(url, download=False)
            formats = info.get('formats', [])
            print(f"Client {c}: SUCCESS! Title: {info.get('title')}, Formats: {len(formats)}")
            break
    except Exception as e:
        err = str(e)
        first_line = err.split('\n')[0] if err else 'Unknown'
        print(f"Client {c}: FAILED - {first_line[:80]}")
