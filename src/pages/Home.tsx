import { useAuth } from "../hooks/auth";
import { useRelationships } from "../hooks/relationships";

export default function Home() {
  const { user } = useAuth();
  if (!user) return null;

  const { inviteFriend } = useRelationships();

  const [friendsUsername, setFriendsUsername] = []; 
  const handleInviteFriend = (e: SubmitEvent) => {

  }

  return (
    <>
      <h1>Welcome to IceCable</h1>
      Username: {user.username}

      <br />
      <label>Invite a friend to chat</label>
      <br />
      <form onSubmit={handleInviteFriend}>
        <input type="text" placeholder="Friend's username" />
      </form>
    </>
  )
}
