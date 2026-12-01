import { useState } from 'react'
import { View } from 'react-native'
import { Button, Card, Text, ThemeProvider } from 'pearkit'
import { DEFAULT_THEME, THEMES, type ThemeChoice } from './theme'
import { useAppInfo } from './useAppInfo'

const LINKS = [
  { label: 'pearkit', url: 'https://github.com/peardrive/pearkit' },
  { label: 'pearcore', url: 'https://github.com/peardrive/pearcore' },
]

export function App() {
  const [theme, setTheme] = useState<ThemeChoice>(DEFAULT_THEME)
  const info = useAppInfo()

  return (
    <ThemeProvider theme={theme} className="bg-background">
      <View className="flex-1 items-center justify-center gap-6 px-8">
        <View className="items-center gap-2">
          <Text variant="display" className="text-center">
            Hello, world.
          </Text>
          <Text variant="body" tone="muted" className="text-center">
            A small Electron app, styled with pearkit.
          </Text>
        </View>

        <View className="flex-row flex-wrap justify-center gap-2">
          {LINKS.map((link) => (
            <Button
              key={link.url}
              label={link.label}
              icon="link"
              variant="secondary"
              onPress={() => window.open(link.url, '_blank', 'noopener,noreferrer')}
              accessibilityLabel={`Open ${link.label} on GitHub`}
            />
          ))}
        </View>

        {info ? (
          <Text variant="micro" tone="subtle">
            Electron {info.electron} · Chromium {info.chrome}
          </Text>
        ) : null}
      </View>

      <View className="items-center pb-5">
        <Card size="sm" className="w-auto flex-row items-center gap-3 rounded-full pl-4 pr-2">
          <Text variant="overline" tone="subtle">
            Theme
          </Text>
          <View className="flex-row gap-1">
            {THEMES.map((option) => (
              <Button
                key={option.id}
                label={option.label}
                size="sm"
                variant={theme === option.id ? 'primary' : 'ghost'}
                accessibilityLabel={`Use the ${option.label} theme`}
                onPress={() => setTheme(option.id)}
              />
            ))}
          </View>
        </Card>
      </View>
    </ThemeProvider>
  )
}
