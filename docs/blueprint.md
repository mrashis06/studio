# **App Name**: Coder Dost

## Core Features:

- Code Explanation in Hindi: Explain a given code snippet line by line in simple Hindi, using analogies to aid understanding. The LLM uses a tool to decide if an analogy is helpful or needed for a given line of code.
- Error Debugger: Analyze code for errors, correct them, and provide an explanation of the cause and the fix. The LLM uses a tool to test different solutions for errors.
- Code Optimizer: Optimize the provided code for time complexity and explain the changes made. The LLM uses a tool to check existing complexity against the updated complexity.
- Input Code Handling: Accept code input from users and forward to backend Cloud Function.
- Display Explanation: Show code explanations and any returned output in an easy to read format.
- Loading Animation: Display a loading indicator when waiting for the Gemini API to respond.

## Style Guidelines:

- Primary color: Medium bright, saturated blue (#4285F4) to convey trust, coding environment, and intelligence. The hue evokes coding platforms while avoiding the overly corporate.
- Background color: Light, desaturated blue (#E8F0FE) for a clean and non-distracting interface. It is visibly related to the primary color, and gentle on the eyes during long coding sessions.
- Accent color: A brighter, slightly less saturated violet (#8AB4F8) to provide clear affordance and visibility to interactive elements. It is analogous to the primary color, for overall harmony.
- Body and headline font: 'Inter', a grotesque-style sans-serif font, which offers a modern and neutral look, suitable for both headlines and body text.
- Use simple, line-based icons for actions (explain, debug, optimize) and status indicators (loading).
- Maintain a clean, distraction-free layout that prioritizes the code input and the output display area.
- Use a subtle fade-in effect when the Gemini API's response appears.