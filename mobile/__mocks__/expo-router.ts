export const useRouter = jest.fn(() => ({
  push: jest.fn(),
  back: jest.fn(),
  replace: jest.fn(),
}))

export const useLocalSearchParams = jest.fn(() => ({}))
export const useSegments = jest.fn(() => [])
export const Stack = { Screen: jest.fn(() => null) }
export const Tabs = { Screen: jest.fn(() => null) }
export const Redirect = jest.fn(() => null)
