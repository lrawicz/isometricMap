export const globalConfig = {
    // @ts-ignore
    waitPulling: import.meta.env.VITE_WAIT_PULLING||500,
    // @ts-ignore
    apiUrl:import.meta.env.VITE_API_URL||"http://localhost:3000",
    // @ts-ignore
    FPS:import.meta.env.VITE_API_FPS||24,
    isPollingObjects:true

}