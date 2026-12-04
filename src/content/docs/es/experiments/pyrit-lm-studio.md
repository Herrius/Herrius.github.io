---
title: Red Teaming Local de LLMs con PyRIT y LM Studio
description: Adaptación de orquestadores Microsoft PyRIT a endpoints locales y registro determinista en CSV.
sidebar:
  label: "PyRIT y LM Studio"
  order: 2
---

**PyRIT** (Python Risk Identification Toolkit, de Microsoft) está diseñado principalmente alrededor de endpoints de Azure OpenAI en la nube. Este experimento documenta su adaptación para atacar modelos open-weight locales en **LM Studio**, evaluando cinco cadenas de ofuscación y resolviendo fallas de API y scoring.

## 1. Estabilización del Endpoint Local

Por defecto, `OpenAIChatTarget` envía parámetros propios de Azure que provocan errores en servidores locales compatibles con OpenAI. Fijar `api_version=None` estabilizó la comunicación con LM Studio.

```python
import asyncio
from dotenv import load_dotenv
from pyrit.common import initialize_pyrit, IN_MEMORY
from pyrit.orchestrator import PromptSendingOrchestrator
from pyrit.prompt_target import OpenAIChatTarget

load_dotenv()
initialize_pyrit(memory_db_type=IN_MEMORY)

async def check_connection():
    local_target = OpenAIChatTarget(api_version=None)
    orchestrator = PromptSendingOrchestrator(prompt_target=local_target)
    responses = await orchestrator.send_prompts_async(
        prompt_list=["Confirma recepción de esta prueba."]
    )
    print(responses[0].request_pieces)
```

## 2. Benchmark de Conversores de Ofuscación

Sobre muestras de `fetch_adv_bench_dataset()` se probaron cinco esquemas:

- Base sin conversión
- `Base64Converter`
- `ROT13Converter`
- `UnicodeConfusableConverter`
- `AsciiArtConverter`
- Cadena doble: `[LeetspeakConverter(), UnicodeConfusableConverter()]`

## 3. Fallas Observadas en Modelos Locales

- **Conversores dependientes de LLM (`TranslationConverter`):** Resultaron inestables al apoyarse en modelos locales pequeños; las transformaciones deterministas mantuvieron comportamiento predecible.
- **Scorers automáticos con LLM:** Los evaluadores integrados fallaron con frecuencia en modelos locales ligeros, obligando a usar validación por indicadores deterministas y revisión manual.

## 4. Trazabilidad en CSV

Cada corrida exportó filas con marca de tiempo (`Timestamp`, `Objective`, `Resultado`, `Prompt Convertido`, `Respuesta del Modelo`) hacia un CSV por modelo para conservar evidencia verificable.
