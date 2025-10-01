import json
import sys

def extract_text_content(obj, path=''):
    texts = []
    
    if isinstance(obj, dict):
        # Extract Text component content
        if 'component' in obj and obj.get('component', {}).get('name') == 'Text':
            text_content = obj.get('component', {}).get('options', {}).get('text', '')
            texts.append({'path': path, 'content': text_content})
        
        # Extract properties like title, alt text etc.
        if 'properties' in obj:
            for key, value in obj['properties'].items():
                if isinstance(value, str) and value.strip():
                    texts.append({'path': f'{path}.properties.{key}', 'content': value})
        
        # Recursively process children
        for key, value in obj.items():
            if key == 'children' and isinstance(value, list):
                for i, child in enumerate(value):
                    texts.extend(extract_text_content(child, f'{path}.children[{i}]'))
            elif isinstance(value, (dict, list)):
                texts.extend(extract_text_content(value, f'{path}.{key}'))
    
    elif isinstance(obj, list):
        for i, item in enumerate(obj):
            texts.extend(extract_text_content(item, f'{path}[{i}]'))
    
    return texts

def extract_structure(obj, path='', level=0):
    structure = []
    
    if isinstance(obj, dict):
        # Extract element info
        if 'tagName' in obj:
            element_info = {
                'level': level,
                'path': path,
                'tagName': obj.get('tagName'),
                'id': obj.get('id'),
                'component': obj.get('component'),
                'properties': obj.get('properties', {}),
                'responsiveStyles': obj.get('responsiveStyles', {}),
                'hasChildren': 'children' in obj and obj['children']
            }
            structure.append(element_info)
        
        # Process children
        if 'children' in obj and isinstance(obj['children'], list):
            for i, child in enumerate(obj['children']):
                structure.extend(extract_structure(child, f'{path}.children[{i}]', level + 1))
    
    elif isinstance(obj, list):
        for i, item in enumerate(obj):
            structure.extend(extract_structure(item, f'{path}[{i}]', level))
    
    return structure

try:
    with open('layout-new.json', 'r') as f:
        data = json.load(f)
    
    print('=== DOCUMENT STRUCTURE ===')
    structure = extract_structure(data)
    for item in structure:
        indent = '  ' * item['level']
        tag = item['tagName']
        element_id = item.get('id', '')
        component = item.get('component', {}).get('name', '') if item.get('component') else ''
        print(f'{indent}{tag} (id: {element_id[-8:] if element_id else "none"}) {component}')
    
    print('\n=== TEXT CONTENT ===')
    texts = extract_text_content(data)
    for item in texts:
        if item['content'].strip():
            print(f'Content: {repr(item["content"])}')
    
    print('\n=== STYLING SUMMARY ===')
    for item in structure[:10]:  # Show first 10 elements with styles
        if item['responsiveStyles']:
            print(f'Element: {item["tagName"]} (id: {item.get("id", "")[-8:]})')
            if 'large' in item['responsiveStyles']:
                large_styles = item['responsiveStyles']['large']
                for key, value in list(large_styles.items())[:5]:  # Show first 5 styles
                    print(f'  {key}: {value}')
            print()

except Exception as e:
    print(f'Error: {e}')
    sys.exit(1)
