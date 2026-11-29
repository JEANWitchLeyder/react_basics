const CustomButton = ({text,onAction}) => {
  return (<button onClick={onAction} type="button">{text}</button>);
};

export default CustomButton