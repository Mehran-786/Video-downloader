import json, sys
sys.stdout.reconfigure(encoding='utf-8')
with open(r'C:\Users\mehra\.gemini\antigravity-ide\brain\2f1bb424-a096-4ad7-b4ad-064de88c301e\.system_generated\logs\transcript.jsonl', 'r', encoding='utf-8') as f:
    for line in f:
        d = json.loads(line)
        if d.get('step_index') == 4880:
            print("Length of content:", len(d.get('content', '')))
            print("First 500 chars:\n", d.get('content', '')[:500])
