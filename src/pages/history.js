import { useAtom } from 'jotai';
import { useRouter } from 'next/router';
import { searchHistoryAtom } from '@/store'; // Adjust path as needed
import { ListGroup, Button, Card } from 'react-bootstrap'; // Ensure you have react-bootstrap installed
import styles from '@/styles/History.module.css'; // Import the CSS module for styling

const History = () => {
  const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom);
  const router = useRouter();

  // Parse the search history to get a human-readable format
  let parsedHistory = [];

  searchHistory.forEach(h => {
    let params = new URLSearchParams(h);
    let entries = params.entries();
    parsedHistory.push(Object.fromEntries(entries));
  });

  // Function to handle clicking on an item in the history
  const historyClicked = (e, index) => {
    e.stopPropagation(); // Prevent the event from triggering other events
    router.push(`/artwork?searchHistory=${index}`); // Navigate to the artwork page with the searchHistory index
  };

  // Function to remove an item from the search history
  const removeHistoryClicked = (e, index) => {
    e.stopPropagation();
    setSearchHistory(current => {
      let x = [...current];
      x.splice(index, 1); // Remove the item at the given index
      return x;
    });
  };

  return (
    <div>
      <h1>Search History</h1>

      {/* Render a Card if there are no items in the search history */}
      {parsedHistory.length === 0 ? (
        <Card>
          <Card.Body>Nothing Here! Try searching for some artwork.</Card.Body>
        </Card>
      ) : (
        <ListGroup>
          {parsedHistory.map((historyItem, index) => (
            <ListGroup.Item
              key={index}
              class="hover:bg-gray-200 cursor-pointer"
              onClick={(e) => historyClicked(e, index)}
            >
              {/* Render all properties of the current history item */}
              {Object.keys(historyItem).map((key) => (
                <span key={key}>
                  {key}: <strong>{historyItem[key]}</strong>&nbsp;
                </span>
              ))}

              {/* Button to remove the current item */}
              <Button
                className="float-end"
                variant="danger"
                size="sm"
                onClick={(e) => removeHistoryClicked(e, index)}
              >
                &times;
              </Button>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </div>
  );
};

export default History;
