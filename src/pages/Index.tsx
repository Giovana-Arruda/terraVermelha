import { PhoneFrame } from "@/components/device/PhoneFrame";
import { GameScreen } from "@/components/game/GameScreen";
import { AuthProvider } from "@/hooks/AuthProvider";

/** O jogo abre direto: a conta é opcional e serve apenas para sincronizar o progresso. */
const Index = () => (
  <PhoneFrame>
    <AuthProvider>
      <GameScreen />
    </AuthProvider>
  </PhoneFrame>
);

export default Index;
