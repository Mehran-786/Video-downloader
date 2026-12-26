import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

transcript_path = r'C:\Users\mehra\.gemini\antigravity-ide\brain\2f1bb424-a096-4ad7-b4ad-064de88c301e\.system_generated\logs\transcript.jsonl'
with open(transcript_path, 'r', encoding='utf-8') as f:
    for line in f:
        data = json.loads(line)
        if data.get('type') == 'USER_INPUT':
            content = data.get('content', '')
            if any(k in content.lower() for k in ['cokie', 'cookie', 'render', 'proxy']):
                print(f"Step {data.get('step_index')}: {content[:160]}")
