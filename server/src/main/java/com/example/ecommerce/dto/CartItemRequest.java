package com.example.ecommerce.dto;

public class CartItemRequest {
    private Long productId;
    private int quantity;
    private Boolean selected;

    public CartItemRequest() {}

    public CartItemRequest(Long productId, int quantity, Boolean selected) {
        this.productId = productId;
        this.quantity = quantity;
        this.selected = selected;
    }

    public Long getProductId() {
        return productId;
    }

    public void setProductId(Long productId) {
        this.productId = productId;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public Boolean getSelected() {
        return selected;
    }

    public void setSelected(Boolean selected) {
        this.selected = selected;
    }
}
