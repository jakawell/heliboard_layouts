[
  [
    { "label": "shift", "width": 0.15 },
    { "type": "placeholder" },
    { "label": "delete", "width": 0.15 }
  ],
  [
    { "label": "symbol_alpha", "width": 0.15 },
    {
      "$": "variation_selector",
      "default": {
        "label": ",", "popup": {
          "relevant":
            [
              { "label": "voice" },
              { "label": "emoji" },
              { "label": "one_handed" },
              { "label": "settings" }
            ]
        }
      },
      "email": {
        "label": "@", "popup": {
          "relevant":
            [
              { "label": "voice" },
              { "label": "emoji" },
              { "label": "one_handed" }
            ]
        }
      },
      "uri": {
        "label": "/", "popup": {
          "relevant":
            [
              { "label": "voice" },
              { "label": "emoji" },
              { "label": "one_handed" }
            ]
        }
      }
    },
    { "$": "keyboard_state_selector", "languageKeyEnabled": { "$": "keyboard_state_selector", "alphabet": { "label": "language_switch" } } },
    { "$": "keyboard_state_selector", "emojiKeyEnabled": { "$": "keyboard_state_selector", "alphabet": { "label": "emoji" } } },
    { 
      "$": "keyboard_state_selector", 
      "symbols": {
        "label": "0",
        "type":"numeric",
        "labelFlags": 1073741824,
        "popup": {
          "relevant": [
            { "label": "⁰" },
            { "label": "∅" }
          ]
        }
      }
    },
    { "$": "keyboard_state_selector", "symbols": { "label": "." } },
    { 
      "$": "keyboard_state_selector", 
      "symbols": {
        "label": "\"",
        "labelFlags": 1073741824,
        "popup": {
          "relevant": [
            { "label": "“" },
            { "label": "”" },
            { "label": "‘" },
            { "label": "’" },
            { "label": "«" },
            { "label": "»" }
          ]
        }
      },
    },
    { "label": "space" },
    { 
      "$": "keyboard_state_selector",
      "default": {
        "label": ".",
        "popup": {
          "relevant": [
            { "label": "!" },
            { "label": "?" }
          ]
      }
      },
      "symbols": {
        "label": "*",
        "labelFlags": 1073741824,
        "popup": {
          "relevant": [
            { "label": "×" }
          ]
        }
      },
    },
    { "label": "action", "width": 0.15 }
  ]
]