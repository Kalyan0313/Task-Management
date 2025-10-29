import React, { useState, useEffect } from 'react';
import { Container, Card, Table, Button, Badge, Alert, Spinner, Modal, Row, Col } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import ItemForm from './ItemForm';

const ItemList = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const { user } = useAuth();

  // Mock data for demonstration
  useEffect(() => {
    const mockItems = [
      { id: 1, name: 'Laptop', description: 'Dell Inspiron 15', price: 899.99, category: 'Electronics' },
      { id: 2, name: 'Coffee Mug', description: 'Ceramic coffee mug', price: 12.99, category: 'Kitchen' },
      { id: 3, name: 'Notebook', description: 'Spiral bound notebook', price: 5.99, category: 'Office' }
    ];
    
    setTimeout(() => {
      setItems(mockItems);
      setLoading(false);
    }, 1000);
  }, []);

  const handleAddItem = (itemData) => {
    const newItem = {
      id: Date.now(),
      ...itemData,
      createdAt: new Date().toISOString()
    };
    setItems([...items, newItem]);
    setShowForm(false);
  };

  const handleEditItem = (itemData) => {
    setItems(items.map(item => 
      item.id === editingItem.id 
        ? { ...item, ...itemData, updatedAt: new Date().toISOString() }
        : item
    ));
    setEditingItem(null);
    setShowForm(false);
  };

  const handleDeleteClick = (item) => {
    setItemToDelete(item);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = () => {
    setItems(items.filter(item => item.id !== itemToDelete.id));
    setShowDeleteModal(false);
    setItemToDelete(null);
  };

  const handleEditClick = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingItem(null);
  };

  if (loading) {
    return (
      <Container className="mt-4">
        <div className="text-center">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
          <p className="mt-2">Loading items...</p>
        </div>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Row>
        <Col>
          <Card className="shadow-sm">
            <Card.Header className="bg-primary text-white d-flex justify-content-between align-items-center">
              <h4 className="mb-0">
                <i className="bi bi-list-ul me-2"></i>
                Items Management
              </h4>
              <Button 
                variant="light" 
                onClick={() => setShowForm(true)}
                size="sm"
              >
                <i className="bi bi-plus-circle me-1"></i>
                Add Item
              </Button>
            </Card.Header>
            <Card.Body>
              {error && (
                <Alert variant="danger">
                  {error}
                </Alert>
              )}

              {items.length === 0 ? (
                <Alert variant="info" className="text-center">
                  <i className="bi bi-info-circle me-2"></i>
                  No items found. Click "Add Item" to create your first item.
                </Alert>
              ) : (
                <div className="table-responsive">
                  <Table striped hover>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map(item => (
                        <tr key={item.id}>
                          <td className="fw-bold">{item.name}</td>
                          <td>{item.description}</td>
                          <td>
                            <Badge bg="secondary">{item.category}</Badge>
                          </td>
                          <td className="fw-bold text-success">
                            ${item.price.toFixed(2)}
                          </td>
                          <td>
                            <Button 
                              variant="outline-primary" 
                              size="sm" 
                              className="me-2"
                              onClick={() => handleEditClick(item)}
                            >
                              <i className="bi bi-pencil"></i>
                            </Button>
                            <Button 
                              variant="outline-danger" 
                              size="sm"
                              onClick={() => handleDeleteClick(item)}
                            >
                              <i className="bi bi-trash"></i>
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Item Form Modal */}
      <ItemForm
        show={showForm}
        onHide={handleFormClose}
        onSubmit={editingItem ? handleEditItem : handleAddItem}
        item={editingItem}
        isEditing={!!editingItem}
      />

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete "{itemToDelete?.name}"? This action cannot be undone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDeleteConfirm}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default ItemList;

