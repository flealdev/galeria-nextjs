# Galeria de Fotos

Uma aplicação desktop nativa (Electron) focada em visualizar álbuns de fotos e imagens soltas presentes no seu disco local, construída com um painel moderno e *premium* utilizando **React** e **Next.js (Exportação Estática)**.

> 🤖 **Construído por IA**
> Este projeto foi arquitetado e desenvolvido do zero pelo **Antigravity**, o assistente virtual autônomo de programação em inteligência artificial do **Google DeepMind**, trabalhando em colaboração direta com o usuário através de um par-programming (Pair Programming) iterativo.
>
> 💡 **Nota de Desenvolvimento:** A aplicação foi criada mediante a revisão e direcionamento de um dev júnior e consumindo créditos gratuitos do modelo de Inteligência Artificial num tempo total de desenvolvimento de menos de 2 horas. Um marco de produtividade e eficiência!

## 🚀 Tecnologias e Arquitetura

O sistema adota uma arquitetura 100% autossuficiente e *offline-first*:
- **Frontend**: Next.js 14+ (Client Components), React 19 e estilização em Vanilla CSS focada em design *premium* (modo noturno, micro-interações e *glassmorphism*).
- **Backend/Core**: Electron. Usado para se comunicar diretamente com o sistema de arquivos local (`fs` do Node) usando rotas de IPC (Inter-Process Communication), trazendo ultra performance sem necessitar expor APIs web locais.
- **Protocolo Customizado (`local-media://`)**: As imagens são carregadas através de um protocolo nativo otimizado no Electron para evitar limites e latências dos navegadores tradicionais, possibilitando transições rápidas e renderização pesada de imagens.

## 📁 Estrutura Esperada

A Galeria busca as fotos analisando uma pasta de nível pai chamada `fotos`. Ou seja, se este repositório estiver em `/fotos/galeria`, ele lerá o que estiver dentro de `/fotos`.
Ele exibirá como Álbuns todas as subpastas encontradas na raiz e possuirá um álbum especial `"Fotos soltas"` agregando arquivos isolados na raiz de `/fotos`.

## ⚙️ Scripts de Execução e Compilação

Para executar este projeto, basta ter o Node.js e o NPM instalados localmente.

### Rodar no Ambiente de Desenvolvimento

Este comando irá subir o Next.js em "dev mode", o empacotador de IPC e em seguida abrirá a janela nativa do Electron pronta para uso:

```bash
npm run electron:dev
```

### Criar o Executável Nativo para o Windows (.exe)

O comando abaixo é responsável por compilar e exportar todo o Frontend Estático, minificar o backend em Electron e produzir as versões compiladas em um instalador (`Setup.exe`) ou aplicação portátil, utilizando o `electron-builder`. 
Nenhuma dependência extra (como o Node) será exigida na máquina alvo!

```bash
npm run make
```

Após finalizado, procure seu executável dentro da pasta **`dist/`** que será gerada na raiz do projeto.
